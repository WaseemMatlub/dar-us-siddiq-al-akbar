-- Archery between friends: three arrows each, two rounds. The tables are closed; everything goes through the functions,
-- which check the player's own code (pf_auth) and that the two are friends (pf_are_friends). push_out holds the notices
-- that the "nudge" function sends. The functions themselves (am_new, am_act, am_shoot, am_list, push_take) are in the
-- project's migrations: archery_matches, archery_matches_tidy, archery_matches_where_arrows_landed.
create table public.arch_matches (id bigint generated always as identity primary key, a uuid not null references public.profiles(id) on delete cascade, b uuid not null references public.profiles(id) on delete cascade,
  state text not null default 'asked' check (state in ('asked','on','done')), seed integer not null default floor(random()*1000000)::int,
  a1 smallint[], a2 smallint[], b1 smallint[], b2 smallint[],          -- the points of each arrow: player a and b, rounds 1 and 2
  pa1 smallint[], pa2 smallint[], pb1 smallint[], pb2 smallint[],      -- where each arrow landed, so the friend can watch it
  at timestamptz not null default now(), upd timestamptz not null default now(), check (a <> b));
create index arch_matches_a on public.arch_matches(a); create index arch_matches_b on public.arch_matches(b);
create table public.push_out (id bigint generated always as identity primary key, pid uuid not null references public.profiles(id) on delete cascade, title text not null, body text not null, tag text not null, at timestamptz not null default now(), sent_at timestamptz);
create index push_out_wait on public.push_out(at) where sent_at is null; create index push_out_pid on public.push_out(pid);
alter table public.arch_matches enable row level security; alter table public.push_out enable row level security;
revoke all on public.arch_matches, public.push_out from anon, authenticated;
