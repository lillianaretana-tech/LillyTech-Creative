alter table public.ventas_clientes add column entregada_en timestamptz;
grant update (entregada_en) on public.ventas_clientes to authenticated;

create index movimientos_inventario_articulo_usuario_idx
  on public.movimientos_inventario (articulo_id, usuario_id);

create function public.bloquear_movimiento_inventario()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  anterior uuid;
  siguiente uuid;
begin
  if tg_op <> 'INSERT' then anterior := old.articulo_id; end if;
  if tg_op <> 'DELETE' then siguiente := new.articulo_id; end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(least(anterior, siguiente)::text, 38142));
  if anterior is distinct from siguiente and anterior is not null and siguiente is not null then
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(greatest(anterior, siguiente)::text, 38142));
  end if;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke execute on function public.bloquear_movimiento_inventario() from public, anon, authenticated;
create trigger bloquear_movimiento_inventario
  before insert or update or delete on public.movimientos_inventario
  for each row execute function public.bloquear_movimiento_inventario();

create function public.registrar_salida_venta()
returns trigger
language plpgsql
security invoker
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

revoke execute on function public.registrar_salida_venta() from public, anon, authenticated;
create trigger registrar_salida_venta
  before update on public.ventas_clientes
  for each row execute function public.registrar_salida_venta();
