create schema creative_security;
revoke all on schema creative_security from public;
grant usage on schema creative_security to authenticated;

create table creative_security.miembros (
  usuario_id uuid primary key references auth.users(id) on delete cascade,
  espacio_id uuid not null references auth.users(id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 100),
  perfil text not null check (perfil in ('admin','ventas','inventario','consulta')),
  activo boolean not null default true,
  check (usuario_id <> espacio_id or (perfil = 'admin' and activo))
);
alter table creative_security.miembros enable row level security;
revoke all on creative_security.miembros from public, anon, authenticated;

-- Preserve the existing owner's account without embedding personal data in the repository.
insert into creative_security.miembros (usuario_id,espacio_id,nombre,perfil)
select u.id, u.id, 'Liliana', 'admin'
from auth.users u
where not u.is_anonymous and u.email_confirmed_at is not null
  and exists (select 1 from public.inventario i where i.usuario_id=u.id)
  and 1 = (select count(*) from auth.users where not is_anonymous);

create function creative_security.mi_acceso()
returns table (espacio_id uuid, nombre text, perfil text)
language sql stable security definer set search_path = ''
as $$
  select m.espacio_id,m.nombre,m.perfil from creative_security.miembros m
  where m.usuario_id=(select auth.uid()) and m.activo
    and (select (auth.jwt()->>'is_anonymous') is distinct from 'true')
$$;

create function creative_security.espacio(p_permiso text)
returns uuid language sql stable security invoker set search_path = ''
as $$
  select a.espacio_id from creative_security.mi_acceso() a
  where a.perfil='admin'
     or (p_permiso='ventas' and a.perfil='ventas')
     or (p_permiso='inventario' and a.perfil='inventario')
     or p_permiso='consulta'
$$;

create function public.creative_mi_acceso()
returns table (espacio_id uuid, nombre text, perfil text)
language sql stable security invoker set search_path = ''
as $$ select * from creative_security.mi_acceso() $$;

create function creative_security.equipo()
returns table (usuario_id uuid, nombre text, correo text, perfil text, activo boolean, titular boolean)
language sql stable security definer set search_path = ''
as $$
  select m.usuario_id,m.nombre,u.email::text,m.perfil,m.activo,(m.usuario_id=m.espacio_id)
  from creative_security.miembros m join auth.users u on u.id=m.usuario_id
  where m.espacio_id=(select creative_security.espacio('admin'))
  order by (m.usuario_id=m.espacio_id) desc,m.nombre,m.usuario_id
$$;

create function public.creative_equipo()
returns table (usuario_id uuid, nombre text, correo text, perfil text, activo boolean, titular boolean)
language sql stable security invoker set search_path = ''
as $$ select * from creative_security.equipo() $$;

create function creative_security.asignar_perfil(p_correo text,p_nombre text,p_perfil text,p_activo boolean)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_espacio uuid := creative_security.espacio('admin');
  v_usuario uuid;
begin
  if v_espacio is null then raise exception 'Se requiere acceso de administración.' using errcode='42501'; end if;
  if p_perfil not in ('admin','ventas','inventario','consulta')
     or p_perfil is null or p_activo is null
     or coalesce(char_length(btrim(p_nombre)),0) not between 1 and 100 then
    raise exception 'Revisá el nombre y el perfil.';
  end if;
  select u.id into v_usuario from auth.users u
  where lower(u.email)=lower(btrim(p_correo)) and not u.is_anonymous
    and u.email_confirmed_at is not null and u.deleted_at is null
  limit 1;
  if v_usuario is null then raise exception 'Primero debe existir una cuenta de acceso confirmada con ese correo.'; end if;
  if v_usuario=v_espacio then raise exception 'El acceso de la cuenta titular está protegido.'; end if;

  insert into creative_security.miembros as m (usuario_id,espacio_id,nombre,perfil,activo)
  values(v_usuario,v_espacio,btrim(p_nombre),p_perfil,p_activo)
  on conflict (usuario_id) do update set nombre=excluded.nombre, perfil=excluded.perfil, activo=excluded.activo
  where m.espacio_id=excluded.espacio_id;
  if not found then raise exception 'La cuenta pertenece a otro espacio.'; end if;
end;
$$;

create function public.creative_asignar_perfil(p_correo text,p_nombre text,p_perfil text,p_activo boolean)
returns void
language sql security invoker set search_path = ''
as $$ select creative_security.asignar_perfil(p_correo,p_nombre,p_perfil,p_activo) $$;

create function creative_security.catalogo(p_buscar text,p_desde integer,p_limite integer)
returns table (id uuid,nombre text,unidad text,existencia numeric)
language sql stable security definer set search_path = ''
as $$
  with productos as (
    select i.id,i.usuario_id,i.nombre,i.unidad from public.inventario i
    where i.usuario_id=(select creative_security.espacio('consulta'))
       and strpos(lower(i.nombre), lower(btrim(coalesce(p_buscar,''))))>0
    order by i.nombre,i.id
    limit least(100,greatest(1,coalesce(p_limite,21)))
    offset greatest(0,coalesce(p_desde,0))
  )
  select p.id,p.nombre,p.unidad,coalesce((
    select sum(m.cantidad) from public.movimientos_inventario m
    where m.usuario_id=p.usuario_id and m.articulo_id=p.id
  ),0)
  from productos p order by p.nombre,p.id
$$;

create function public.creative_catalogo(p_buscar text,p_desde integer,p_limite integer)
returns table (id uuid,nombre text,unidad text,existencia numeric)
language sql stable security invoker set search_path = ''
as $$ select * from creative_security.catalogo(p_buscar,p_desde,p_limite) $$;

revoke execute on all functions in schema creative_security from public, anon;
grant execute on all functions in schema creative_security to authenticated;
revoke execute on function public.creative_mi_acceso(),public.creative_equipo(),
 public.creative_asignar_perfil(text,text,text,boolean),public.creative_catalogo(text,integer,integer) from public, anon;
grant execute on function public.creative_mi_acceso(),public.creative_equipo(),
 public.creative_asignar_perfil(text,text,text,boolean),public.creative_catalogo(text,integer,integer) to authenticated;

do $$
declare t record;
begin
  for t in select * from (values
    ('abonos','propietario','admin'),('activos','propietario','admin'),('compras','propietario','admin'),
    ('cotizaciones','propietario','admin'),('cuotas','propietario','admin'),
    ('movimientos_financieros','propietario','admin'),('prestamos','propietario','admin'),
    ('proveedores','propietario','admin'),('pedidos','own_pedidos','admin'),
    ('pedido_items','own_items','admin'),('presupuestos','own_presupuestos','admin'),
    ('inventario','propietario','inventario'),('movimientos_inventario','propietario','inventario'),
    ('cotizaciones_clientes','cotizaciones_clientes_propietario','ventas')
  ) as cfg(tabla,politica,permiso)
  loop
    execute format('drop policy %I on public.%I',t.politica,t.tabla);
    execute format(
      'create policy acceso_perfil on public.%I to authenticated
        using (usuario_id=(select creative_security.espacio(%L)))
        with check (usuario_id=(select creative_security.espacio(%L)))',
      t.tabla,t.permiso,t.permiso
    );
    execute format('alter table public.%I alter column usuario_id set default creative_security.espacio(%L)',t.tabla,t.permiso);
  end loop;
end;
$$;

drop policy perfil_cotizaciones_propietario on public.perfil_cotizaciones;
create policy datos_comerciales_lectura on public.perfil_cotizaciones for select to authenticated
  using (usuario_id=(select creative_security.espacio('ventas')));
create policy datos_comerciales_admin on public.perfil_cotizaciones to authenticated
  using (usuario_id=(select creative_security.espacio('admin')))
  with check (usuario_id=(select creative_security.espacio('admin')));
alter table public.perfil_cotizaciones alter column usuario_id set default creative_security.espacio('admin');

drop policy ventas_clientes_lectura on public.ventas_clientes;
drop policy ventas_clientes_creacion on public.ventas_clientes;
drop policy ventas_clientes_edicion on public.ventas_clientes;
create policy ventas_clientes_lectura on public.ventas_clientes for select to authenticated
  using (usuario_id=(select creative_security.espacio('ventas')));
create policy ventas_clientes_creacion on public.ventas_clientes for insert to authenticated
  with check (usuario_id=(select creative_security.espacio('ventas')) and (cotizacion_id is null or exists (
    select 1 from public.cotizaciones_clientes c
    where c.id=ventas_clientes.cotizacion_id and c.usuario_id=ventas_clientes.usuario_id and c.estado='lista'
  )));
create policy ventas_clientes_edicion on public.ventas_clientes for update to authenticated
  using (usuario_id=(select creative_security.espacio('ventas')))
  with check (usuario_id=(select creative_security.espacio('ventas')));
alter table public.ventas_clientes alter column usuario_id set default creative_security.espacio('ventas');

alter table public.movimientos_inventario add column registrado_por uuid, add column registrado_nombre text;
alter table public.ventas_clientes add column registrado_por uuid, add column registrado_nombre text,
  add column entregado_por uuid, add column entregado_nombre text,
  add column cobrado_por uuid, add column cobrado_nombre text;

create function creative_security.registrar_actor()
returns trigger language plpgsql security invoker set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
  v_nombre text;
begin
  select a.nombre into v_nombre from creative_security.mi_acceso() a;
  if tg_op='INSERT' then
    new.registrado_por := v_actor;
    new.registrado_nombre := v_nombre;
    if tg_table_name='ventas_clientes' then
      if new.datos ? 'pago' then
        new.cobrado_por := v_actor;
        new.cobrado_nombre := v_nombre;
      end if;
    end if;
  else
    new.registrado_por := old.registrado_por;
    new.registrado_nombre := old.registrado_nombre;
    if tg_table_name='ventas_clientes' then
      if old.entregada_en is null and new.entregada_en is not null then
        new.entregado_por := v_actor;
        new.entregado_nombre := v_nombre;
      end if;
      if new.datos->'pago' is distinct from old.datos->'pago' and new.datos ? 'pago' then
        new.cobrado_por := v_actor;
        new.cobrado_nombre := v_nombre;
      end if;
    end if;
  end if;
  return new;
end;
$$;
revoke execute on function creative_security.registrar_actor() from public, anon, authenticated;
create trigger auditoria_movimiento before insert or update on public.movimientos_inventario
  for each row execute function creative_security.registrar_actor();
create trigger auditoria_venta before insert or update on public.ventas_clientes
  for each row execute function creative_security.registrar_actor();

-- The existing delivery trigger keeps its OID. Only its bounded stock write is privileged.
alter function public.registrar_salida_venta() set schema creative_security;
create or replace function creative_security.registrar_salida_venta()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  linea jsonb;
  cantidad_linea numeric;
  producto record;
  existencia numeric;
  nombre_articulo text;
begin
  if old.entregada_en is not null then
    if new.entregada_en is distinct from old.entregada_en
       or new.datos->'items' is distinct from old.datos->'items' then
      raise exception 'La entrega ya se registró. Los artículos y cantidades están cerrados.';
    end if;
    return new;
  end if;
  if new.entregada_en is null then return new; end if;
  if creative_security.espacio('ventas') is distinct from old.usuario_id then
    raise exception 'Se requiere acceso de ventas para confirmar la entrega.' using errcode='42501';
  end if;

  if new.datos->'items' is distinct from old.datos->'items' then
    raise exception 'Guardá los cambios de la venta antes de confirmar la entrega.';
  end if;
  if pg_catalog.jsonb_array_length(old.datos->'items') not between 1 and 100 then
    raise exception 'La venta debe tener entre 1 y 100 líneas.';
  end if;

  for linea in select value from pg_catalog.jsonb_array_elements(old.datos->'items')
  loop
    if coalesce(linea->>'producto_id','') = '' then continue; end if;
    if linea->>'producto_id' !~* '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then
      raise exception 'Revisá los artículos vinculados al Inventario.';
    end if;
    begin
      cantidad_linea := (linea->>'qty')::numeric;
    exception when invalid_text_representation or numeric_value_out_of_range then
      cantidad_linea := null;
    end;
    if cantidad_linea is null or cantidad_linea not between 0.001 and 9999.999
       or cantidad_linea <> pg_catalog.trunc(cantidad_linea, 3) then
      raise exception 'Revisá las cantidades de los artículos vinculados al Inventario.';
    end if;
  end loop;

  new.entregada_en := pg_catalog.clock_timestamp();

  for producto in
    select (item->>'producto_id')::uuid as id, sum((item->>'qty')::numeric) as unidades
    from pg_catalog.jsonb_array_elements(old.datos->'items') as items(item)
    where coalesce(item->>'producto_id','') <> ''
    group by 1
    order by 1
  loop
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(producto.id::text, 38142));

    select i.nombre into nombre_articulo
    from public.inventario i where i.id = producto.id and i.usuario_id = old.usuario_id;
    if not found then
      raise exception 'Uno de los artículos vinculados ya no está disponible en tu Inventario.';
    end if;

    select coalesce(sum(m.cantidad), 0) into existencia
    from public.movimientos_inventario m where m.articulo_id = producto.id and m.usuario_id = old.usuario_id;
    if existencia < producto.unidades then
      raise exception 'Existencias insuficientes para %. Disponibles: %, requeridas: %.',
        nombre_articulo, pg_catalog.trim_scale(existencia), pg_catalog.trim_scale(producto.unidades);
    end if;

    insert into public.movimientos_inventario (usuario_id, articulo_id, fecha, cantidad, concepto)
    values (old.usuario_id, producto.id, (new.entregada_en at time zone 'America/Costa_Rica')::date,
      -producto.unidades, 'Salida por venta · ' || old.id);
  end loop;

  return new;
end;
$$;
revoke execute on function creative_security.registrar_salida_venta() from public, anon, authenticated;

create or replace function public.creative_save_order(p_id uuid,p_periodo text,p_items jsonb,p_notas text,p_total numeric)
returns uuid language plpgsql security invoker set search_path = ''
as $$
declare
  v_id uuid;
  v_espacio uuid := creative_security.espacio('admin');
begin
  if v_espacio is null then raise exception 'Se requiere acceso de administración.' using errcode='42501'; end if;
  if jsonb_array_length(p_items)=0 then raise exception 'Pedido vacío'; end if;
  if p_id is null then
    insert into public.pedidos(periodo,total,notas) values(p_periodo,p_total,p_notas) returning id into v_id;
  else
    update public.pedidos set total=p_total,notas=p_notas where id=p_id and usuario_id=v_espacio returning id into v_id;
    if v_id is null then raise exception 'Pedido no encontrado'; end if;
    delete from public.pedido_items where pedido_id=v_id;
  end if;
  insert into public.pedido_items(pedido_id,producto_id,codigo,descripcion,linea,precio,cantidad,es_gasto)
  select v_id,x.producto_id,x.codigo,x.descripcion,x.linea,x.precio,x.cantidad,x.es_gasto
  from jsonb_to_recordset(p_items) as x(producto_id uuid,codigo text,descripcion text,linea text,
    precio numeric,cantidad numeric,es_gasto boolean);
  return v_id;
end
$$;
