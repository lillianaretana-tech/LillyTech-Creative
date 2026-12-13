create table public.ventas_clientes (
  id uuid primary key,
  usuario_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  cotizacion_id uuid references public.cotizaciones_clientes(id) deferrable initially deferred,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now(),
  revision uuid not null,
  clave_comprobante text check (clave_comprobante ~ '^[0-9]{50}$'),
  datos jsonb not null check (
    jsonb_typeof(datos) = 'object'
    and coalesce(jsonb_typeof(datos->'fields') = 'object', false)
    and coalesce(jsonb_typeof(datos->'items') = 'array', false)
    and length(datos::text) <= 250000
  ),
  unique (usuario_id, cotizacion_id),
  unique (usuario_id, clave_comprobante)
);

create index ventas_clientes_historial_idx on public.ventas_clientes (usuario_id, actualizado desc, id desc);
create index ventas_clientes_cotizacion_idx on public.ventas_clientes (cotizacion_id) where cotizacion_id is not null;
alter table public.ventas_clientes enable row level security;
revoke all on public.ventas_clientes from public, anon, authenticated;
grant select on public.ventas_clientes to authenticated;
grant insert (id, cotizacion_id, revision, datos) on public.ventas_clientes to authenticated;
grant update (actualizado, revision, datos, clave_comprobante) on public.ventas_clientes to authenticated;

create policy ventas_clientes_lectura on public.ventas_clientes for select to authenticated
  using (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'));
create policy ventas_clientes_creacion on public.ventas_clientes for insert to authenticated
  with check (
    usuario_id = (select auth.uid())
    and (select (auth.jwt()->>'is_anonymous') is distinct from 'true')
    and (cotizacion_id is null or exists (
      select 1 from public.cotizaciones_clientes c
      where c.id = ventas_clientes.cotizacion_id and c.usuario_id = (select auth.uid()) and c.estado = 'lista'
    ))
  );
create policy ventas_clientes_edicion on public.ventas_clientes for update to authenticated
  using (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'))
  with check (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'));
