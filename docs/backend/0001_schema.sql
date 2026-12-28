-- Phase 5A preparation only. NOT executed against any database.
-- Supabase/Postgres. Service-role key must never reach the frontend.
create extension if not exists pgcrypto;

create table weddings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  brand text not null check (brand in ('the-vows','janji-nusantara','everbloom')),
  config jsonb not null default '{}',
  rsvp_deadline timestamptz,
  max_guests int not null default 2 check (max_guests between 1 and 10),
  created_at timestamptz not null default now()
);

create table guests (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references weddings(id) on delete cascade,
  display_name text not null check (char_length(display_name) <= 80),
  -- Opaque token: 32 random bytes, base64url, shown once in the invite link.
  -- Only its SHA-256 hash is stored; lookup hashes the presented token.
  token_hash bytea unique not null,
  max_guests int check (max_guests between 1 and 10),
  created_at timestamptz not null default now()
);
create index guests_wedding_idx on guests(wedding_id);

create table rsvps (
  guest_id uuid primary key references guests(id) on delete cascade,
  wedding_id uuid not null references weddings(id) on delete cascade,
  attendance text not null check (attendance in ('attending','unable')),
  guests int not null default 0 check (guests between 0 and 10),
  message text check (char_length(message) <= 500),
  updated_at timestamptz not null default now()
);

create table wishes (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references weddings(id) on delete cascade,
  guest_id uuid references guests(id) on delete set null,
  name text not null check (char_length(name) <= 80),
  message text not null check (char_length(message) <= 280),
  status text not null default 'pending'
    check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create index wishes_public_idx on wishes(wedding_id, status, created_at desc);

alter table weddings enable row level security;
alter table guests enable row level security;
alter table rsvps enable row level security;
alter table wishes enable row level security;

-- Public: read approved wishes only. No public guest/RSVP access at all.
create policy wishes_public_read on wishes
  for select to anon using (status = 'approved');
-- Organizer policies are added with Supabase Auth in Phase 5A
-- (auth.uid() mapped to wedding ownership); none granted here.
-- All writes go through security-definer RPCs below, never direct inserts.

create or replace function submit_rsvp(p_token text, p_attendance text,
  p_guests int, p_message text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare g guests%rowtype; w weddings%rowtype; cap int;
begin
  select * into g from guests
   where token_hash = digest(p_token, 'sha256');
  if not found then raise exception 'invalid token'; end if;
  select * into w from weddings where id = g.wedding_id;
  if w.rsvp_deadline is not null and now() > w.rsvp_deadline then
    raise exception 'rsvp closed'; end if;
  cap := coalesce(g.max_guests, w.max_guests);
  if p_attendance = 'attending' and (p_guests < 1 or p_guests > cap) then
    raise exception 'guest count out of range'; end if;
  insert into rsvps(guest_id, wedding_id, attendance, guests, message)
  values (g.id, g.wedding_id, p_attendance,
          case when p_attendance='attending' then p_guests else 0 end,
          left(coalesce(p_message,''), 500))
  on conflict (guest_id) do update
    set attendance = excluded.attendance, guests = excluded.guests,
        message = excluded.message, updated_at = now();
  return jsonb_build_object('ok', true);
end $$;

create or replace function submit_wish(p_token text, p_name text, p_message text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare g guests%rowtype;
begin
  select * into g from guests where token_hash = digest(p_token, 'sha256');
  if not found then raise exception 'invalid token'; end if;
  -- Rate limit: max 3 wishes per guest per hour.
  if (select count(*) from wishes where guest_id = g.id
        and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'rate limited'; end if;
  insert into wishes(wedding_id, guest_id, name, message)
  values (g.wedding_id, g.id, left(p_name,80), left(p_message,280));
  return jsonb_build_object('ok', true, 'status', 'pending');
end $$;

revoke all on function submit_rsvp(text,text,int,text) from public;
revoke all on function submit_wish(text,text,text) from public;
grant execute on function submit_rsvp(text,text,int,text) to anon;
grant execute on function submit_wish(text,text,text) to anon;
