create table public.cotizaciones_clientes (
  id uuid primary key,
  usuario_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now(),
  revision uuid not null,
  estado text not null check (estado in ('borrador', 'lista')),
  datos jsonb not null check (
    jsonb_typeof(datos) = 'object'
    and coalesce(jsonb_typeof(datos->'fields') = 'object', false)
    and coalesce(jsonb_typeof(datos->'items') = 'array', false)
    and length(datos::text) <= 250000
  )
);

create index cotizaciones_clientes_historial_idx
  on public.cotizaciones_clientes (usuario_id, actualizado desc, id desc);

create table public.perfil_cotizaciones (
  usuario_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  datos jsonb not null check (jsonb_typeof(datos) = 'object' and length(datos::text) <= 8000)
);

alter table public.cotizaciones_clientes enable row level security;
alter table public.perfil_cotizaciones enable row level security;
revoke all on public.cotizaciones_clientes, public.perfil_cotizaciones from public, anon, authenticated;
grant select, insert, update on public.cotizaciones_clientes, public.perfil_cotizaciones to authenticated;

create policy cotizaciones_clientes_propietario on public.cotizaciones_clientes
  for all to authenticated
  using (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'))
  with check (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'));

create policy perfil_cotizaciones_propietario on public.perfil_cotizaciones
  for all to authenticated
  using (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'))
  with check (usuario_id = (select auth.uid()) and (select (auth.jwt()->>'is_anonymous') is distinct from 'true'));
