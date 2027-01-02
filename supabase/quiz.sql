-- Live quiz: one device opens it, the others join with a code or from the public list.
-- The server keeps the time and the points. A game moves on by itself whenever anybody asks for its state,
-- so it doesn't hang when the host's phone goes to sleep. Of our own reviewed questions only the ids are kept
-- (data/live_quiz.json; the letter after the id is the order of the four answers). Questions a teacher wrote himself
-- are only possible in a private lobby (people who have the code); they and all names go through the word check.
-- Every step also goes out on a Realtime channel (lq_push), so that nobody has to wait for his next poll.
-- Everything is deleted after a day. Tables have no policies: all access is through the functions below.

create table if not exists public.lq_games(
  id uuid primary key default gen_random_uuid(), code text not null, host_hash text not null, dev text not null, host text not null, pub boolean not null default false,
  subj text not null, qs text[] not null, ans smallint[] not null, dbl smallint[] not null default '{}',
  ph text not null default 'lobby' check (ph in ('lobby','read','ask','show','board','end')), qi smallint not null default -1, t0 timestamptz, t1 timestamptz,
  hold boolean not null default false, seen timestamptz not null default now(), at timestamptz not null default now());
alter table public.lq_games add column if not exists maxp smallint not null default 100;      -- how many can play
alter table public.lq_games add column if not exists own jsonb;                               -- questions of the teacher's own: [null | {q, o:[2 to 4 answers], y: why}, …], as many as qs
alter table public.lq_games add column if not exists title text;
alter table public.lq_games add column if not exists secs smallint not null default 20;        -- seconds for each question
alter table public.lq_games add column if not exists mode text not null default 'fast';       -- fast: quick answers and three in a row count more; right: only right answers count
alter table public.lq_games add column if not exists teams smallint not null default 0;       -- 0: everybody for himself, 2 to 4 teams (a team's points are the average of its members)
create unique index if not exists lq_games_code on public.lq_games(code) where ph <> 'end';
create index if not exists lq_games_open on public.lq_games(seen) where pub and ph = 'lobby';
create table if not exists public.lq_players(
  id uuid primary key default gen_random_uuid(), game uuid not null references public.lq_games(id) on delete cascade, tok text not null, dev text not null, name text not null,
  pts integer not null default 0, ok smallint not null default 0, got integer not null default 0, rk smallint, rk0 smallint, off boolean not null default false,
  seen timestamptz not null default now(), at timestamptz not null default now());
alter table public.lq_players add column if not exists team smallint not null default 0;
alter table public.lq_players add column if not exists run smallint not null default 0;       -- right answers in a row
alter table public.lq_players add column if not exists bon integer not null default 0;        -- the extra points for them in the last question
alter table public.lq_players add column if not exists barred boolean not null default false;   -- taken out by the host: this device can't come back into this quiz
create index if not exists lq_players_game on public.lq_players(game);
create table if not exists public.lq_answers(
  game uuid not null references public.lq_games(id) on delete cascade, qi smallint not null, player uuid not null references public.lq_players(id) on delete cascade,
  pick smallint not null, ms integer not null, pts integer not null, primary key (game, qi, player));
create index if not exists lq_answers_player on public.lq_answers(player);
alter table public.lq_games enable row level security; alter table public.lq_players enable row level security; alter table public.lq_answers enable row level security;
revoke all on public.lq_games, public.lq_players, public.lq_answers from anon, authenticated;

-- a name that everybody may see: 2 to 16 letters or digits, nothing rude, no title that isn't his; null when it can't be used
create or replace function public.lq_name(p text) returns text language plpgsql stable set search_path to '' as $f$
declare n text := btrim(regexp_replace(coalesce(p,''), '\s+', ' ', 'g'));
begin
  if char_length(n) not between 2 and 16 or n !~ '^[[:alpha:]0-9][[:alpha:]0-9 .''’-]*$' or n !~ '[[:alpha:]]' then return null; end if;
  if lower(n) ~ '^(the )?(allah|god|prophet|messenger|rasul ?(ul)?l?ah|nabi|jibr[ie]+l|iblis|shaytan|satan|dajjal|admin.*|moderator|siddiq app|host)$' then return null; end if;
  if public.mj_check(n) > 0 then return null; end if; return n;
end $f$;

-- tells the screens that something has changed ('' = everybody in the quiz, 'h-' = the host only); if Realtime isn't there, they find out at their next poll
create or replace function public.lq_push(p_game uuid, p_to text, p_what jsonb default '{}') returns void language plpgsql set search_path to '' as $f$
begin perform realtime.send(p_what, 'go', 'lq-' || p_to || p_game::text, false); exception when others then null; end $f$;

-- moves a game to its next step when its time has come; whoever asks first does it, the others go on without waiting.
-- The steps: lobby, "get ready" (board with qi -1) 3 s, read 3.5 s, ask 20 s or until everybody has answered, show 4 s, board 3.2 s (not for somebody who plays alone), read …, end
create or replace function public.lq_tick(p_game uuid) returns void language plpgsql set search_path to '' as $f$
declare g public.lq_games; h public.lq_games; t timestamptz := clock_timestamp(); due boolean; b timestamptz;
begin
  select * into g from public.lq_games where id = p_game; if not found or g.ph in ('lobby','end') then return; end if;
  if g.hold and g.ph in ('show','board') and g.seen > t - interval '60 seconds' then return; end if;
  due := t >= g.t1 + case when g.ph = 'ask' then interval '400 milliseconds' else interval '0' end;
  if not due and g.ph = 'ask' then     -- everybody who is still here has answered
    due := exists (select 1 from public.lq_answers a where a.game = g.id and a.qi = g.qi) and not exists (select 1 from public.lq_players p where p.game = g.id and not p.off and p.seen > t - interval '12 seconds'
      and not exists (select 1 from public.lq_answers a where a.game = g.id and a.qi = g.qi and a.player = p.id)); end if;
  if not due then return; end if;
  select * into h from public.lq_games where id = p_game for update skip locked; if not found or h.ph <> g.ph or h.qi <> g.qi then return; end if;
  b := case when g.ph <> 'ask' and t - g.t1 < interval '2500 milliseconds' then g.t1 else t end;     -- a step begins exactly when the one before it ended: every screen turns at the same moment
  if g.ph = 'read' then update public.lq_games set ph = 'ask', t0 = b, t1 = b + make_interval(secs => g.secs) where id = g.id;
  elsif g.ph = 'ask' then      -- the first right answer gets 1000, every later one less by the time it came after him (a right one never less than 100)
    update public.lq_answers a set pts = greatest(100, round(1000 * (1 - (a.ms - f.m) / (g.secs * 1000.0))))::int from (select min(ms) m from public.lq_answers where game = g.id and qi = g.qi and pts > 0) f where a.game = g.id and a.qi = g.qi and a.pts > 0;
    update public.lq_players p set got = coalesce(x.pts, 0) + x.b, bon = x.b, pts = p.pts + coalesce(x.pts, 0) + x.b, ok = p.ok + case when x.pts > 0 then 1 else 0 end, run = case when x.pts > 0 then p.run + 1 else 0 end, rk0 = p.rk
      from (select q.id, a.pts, case when g.mode = 'fast' and a.pts > 0 and q.run >= 2 then 0 else 0 end b
        from public.lq_players q left join public.lq_answers a on a.game = q.game and a.qi = g.qi and a.player = q.id where q.game = g.id) x where x.id = p.id;
    update public.lq_players p set rk = r.k from (select id, rank() over (order by pts desc) k from public.lq_players where game = g.id and not off) r where r.id = p.id;
    update public.lq_games set ph = 'show', t0 = t, t1 = t + interval '4 seconds' where id = g.id;
  elsif g.ph = 'show' then
    if g.qi + 1 >= cardinality(g.qs) then update public.lq_games set ph = 'end', t0 = b, t1 = null, hold = false where id = g.id;
    elsif (select count(*) from public.lq_players p where p.game = g.id and not p.off) < 2 then update public.lq_games set ph = 'read', qi = g.qi + 1, t0 = b, t1 = b + interval '3500 milliseconds', hold = false where id = g.id;
    else update public.lq_games set ph = 'board', t0 = b, t1 = b + interval '3200 milliseconds', hold = false where id = g.id; end if;
  else update public.lq_games set ph = 'read', qi = g.qi + 1, t0 = b, t1 = b + interval '3500 milliseconds', hold = false where id = g.id; end if;
  perform public.lq_push(g.id, '');
end $f$;

-- 3 to 100 questions, each with the place of its right answer
create or replace function public.lq_ok(p_subj text, p_qs text[], p_ans integer[], p_dbl integer[]) returns boolean language sql immutable set search_path to '' as $f$
  select coalesce(p_subj ~ '^[a-z]{2,12}$' and cardinality(p_qs) between 3 and 100 and cardinality(p_ans) = cardinality(p_qs) and coalesce(cardinality(p_dbl), 0) <= cardinality(p_qs)
    and not exists (select 1 from unnest(p_qs) x where x is null or x !~ '^[0-9a-f]{8}[a-x]$') and not exists (select 1 from unnest(p_ans) x where x is null or x not between 0 and 3), false);
$f$;
create or replace function public.lq_code() returns text language plpgsql volatile set search_path to '' as $f$
declare c text; begin for i in 1..60 loop c := floor(random() * 900000 + 100000)::int::text; if not exists (select 1 from public.lq_games where code = c and ph <> 'end') then return c; end if; end loop; return null; end $f$;

-- questions a teacher wrote himself: 0 when they are all right, otherwise the number of the one that can't be used
create or replace function public.lq_own(p_own jsonb, p_ans integer[]) returns integer language plpgsql stable set search_path to '' as $f$
declare x jsonb; o jsonb; i int := 0;
begin
  if jsonb_typeof(p_own) is distinct from 'array' or jsonb_array_length(p_own) <> cardinality(p_ans) or length(p_own::text) > 40000 then return 99; end if;
  for x in select * from jsonb_array_elements(p_own) loop i := i + 1; if jsonb_typeof(x) = 'null' then continue; end if; o := x->'o';
    if jsonb_typeof(x) <> 'object' or jsonb_typeof(o) is distinct from 'array' or char_length(btrim(coalesce(x->>'q', ''))) not between 3 and 240 or char_length(coalesce(x->>'y', '')) > 400 then return i; end if;
    if jsonb_array_length(o) not between 2 and 4 or p_ans[i] >= jsonb_array_length(o) or exists (select 1 from jsonb_array_elements_text(o) a where char_length(btrim(coalesce(a, ''))) not between 1 and 120) then return i; end if;
    if public.mj_check(concat_ws(' | ', x->>'q', x->>'y', (select string_agg(a, ' | ') from jsonb_array_elements_text(o) a))) > 2 then return i; end if; end loop;
  return 0;
end $f$;

-- opens a lobby: private (only people with the code) or public (everybody sees it in the list), for as many as the host chose.
-- With p_game and p_token it is another round with the people who are still here: same code, new questions, points from zero
create or replace function public.lq_open(p_device text, p_host text, p_subj text, p_pub boolean, p_max integer, p_qs text[], p_ans integer[], p_dbl integer[], p_own jsonb default null, p_title text default null, p_game uuid default null, p_token text default null)
  returns jsonb language plpgsql security definer set search_path to '' as $f$
declare d text; g public.lq_games; nm text; c text; k uuid; bad int; w jsonb; m int := least(greatest(coalesce(p_max, 30), 1), 500); tk text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
  ti text := nullif(left(btrim(regexp_replace(coalesce(p_title, ''), '\s+', ' ', 'g')), 40), '');
begin
  if not public.lq_ok(p_subj, p_qs, p_ans, p_dbl) then raise exception 'bad quiz'; end if;
  if p_own is not null then bad := public.lq_own(p_own, p_ans); if bad > 0 then return jsonb_build_object('err', 'own', 'i', bad); end if;
    select jsonb_agg(case when jsonb_typeof(x) = 'null' then null else jsonb_build_object('q', btrim(x->>'q'), 'o', x->'o', 'y', x->>'y') end order by n) into w from jsonb_array_elements(p_own) with ordinality e(x, n); end if;
  if ti is not null and public.mj_check(ti) > 2 then ti := null; end if;
  if p_game is not null then
    select * into g from public.lq_games where id = p_game and host_hash = public.com_hash(p_token) for update; if not found then return jsonb_build_object('err', 'none'); end if;
    if g.ph <> 'end' then return jsonb_build_object('id', g.id, 'code', g.code); end if;
    if public.com_take(g.dev, 'lq_new', 1, 40) < 1 then return jsonb_build_object('err', 'limit'); end if;
    c := case when exists (select 1 from public.lq_games where code = g.code and ph <> 'end') then public.lq_code() else g.code end; if c is null then return jsonb_build_object('err', 'busy'); end if;
    delete from public.lq_answers where game = g.id;
    update public.lq_players set pts = 0, ok = 0, got = 0, rk = null, rk0 = null, off = off or seen < now() - interval '60 seconds' where game = g.id;
    update public.lq_games set code = c, subj = p_subj, qs = p_qs, ans = p_ans, dbl = '{}', own = w, title = ti, pub = coalesce(p_pub, false) and w is null, maxp = m,
      ph = 'lobby', qi = -1, t0 = null, t1 = null, hold = false, seen = now(), at = now() where id = g.id;
    perform public.lq_push(g.id, ''); return jsonb_build_object('id', g.id, 'code', c); end if;
  d := public.com_hash(p_device); nm := public.lq_name(p_host); if nm is null then return jsonb_build_object('err', 'name'); end if;
  if public.com_take(d, 'lq_new', 1, 40) < 1 then return jsonb_build_object('err', 'limit'); end if;
  delete from public.lq_games where at < now() - interval '20 hours' or (ph in ('lobby','end') and seen < now() - interval '3 hours');
  update public.lq_games set ph = 'end' where dev = d and ph = 'lobby';
  if (select count(*) from public.lq_games where ph <> 'end') > 400 then return jsonb_build_object('err', 'busy'); end if;
  c := public.lq_code(); if c is null then return jsonb_build_object('err', 'busy'); end if;
  insert into public.lq_games(code, host_hash, dev, host, pub, subj, qs, ans, dbl, own, title, maxp)
    values (c, public.com_hash(tk), d, nm, coalesce(p_pub, false) and w is null, p_subj, p_qs, p_ans, '{}', w, ti, m) returning id into k;
  return jsonb_build_object('id', k, 'code', c, 'token', tk, 'host', nm);
end $f$;

-- lq_new and lq_again: for phones that still have the first version of the page
create or replace function public.lq_new(p_device text, p_host text, p_subj text, p_pub boolean, p_qs text[], p_ans integer[], p_dbl integer[]) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare d text := public.com_hash(p_device); nm text := public.lq_name(p_host); c text; k uuid; tk text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if nm is null then return jsonb_build_object('err', 'name'); end if;
  if not public.lq_ok(p_subj, p_qs, p_ans, p_dbl) then raise exception 'bad quiz'; end if;
  if public.com_take(d, 'lq_new', 1, 40) < 1 then return jsonb_build_object('err', 'limit'); end if;
  delete from public.lq_games where at < now() - interval '20 hours' or (ph in ('lobby','end') and seen < now() - interval '3 hours');
  update public.lq_games set ph = 'end' where dev = d and ph = 'lobby';
  if (select count(*) from public.lq_games where ph <> 'end') > 400 then return jsonb_build_object('err', 'busy'); end if;
  c := public.lq_code(); if c is null then return jsonb_build_object('err', 'busy'); end if;
  insert into public.lq_games(code, host_hash, dev, host, pub, subj, qs, ans, dbl) values (c, public.com_hash(tk), d, nm, coalesce(p_pub, false), p_subj, p_qs, p_ans, '{}') returning id into k;
  return jsonb_build_object('id', k, 'code', c, 'token', tk, 'host', nm);
end $f$;

create or replace function public.lq_again(p_game uuid, p_host text, p_subj text, p_qs text[], p_ans integer[], p_dbl integer[]) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; c text;
begin
  select * into g from public.lq_games where id = p_game and host_hash = public.com_hash(p_host) for update; if not found then return jsonb_build_object('err', 'none'); end if;
  if g.ph <> 'end' then return jsonb_build_object('code', g.code); end if;
  if not public.lq_ok(p_subj, p_qs, p_ans, p_dbl) then raise exception 'bad quiz'; end if;
  if public.com_take(g.dev, 'lq_new', 1, 40) < 1 then return jsonb_build_object('err', 'limit'); end if;
  c := case when exists (select 1 from public.lq_games where code = g.code and ph <> 'end') then public.lq_code() else g.code end; if c is null then return jsonb_build_object('err', 'busy'); end if;
  delete from public.lq_answers where game = g.id;
  update public.lq_players set pts = 0, ok = 0, got = 0, rk = null, rk0 = null, off = off or seen < now() - interval '60 seconds' where game = g.id;
  update public.lq_games set code = c, subj = p_subj, qs = p_qs, ans = p_ans, dbl = '{}', own = null, title = null, ph = 'lobby', qi = -1, t0 = null, t1 = null, hold = false, seen = now(), at = now() where id = g.id;
  return jsonb_build_object('code', c);
end $f$;

-- how many places are taken: in the lobby those who are here now, during the quiz everybody who was here in the last three minutes
create or replace function public.lq_here(p_game uuid, p_lobby boolean) returns integer language sql stable set search_path to '' as $f$
  select count(*)::int from public.lq_players p where p.game = p_game and not p.off and p.seen > now() - case when p_lobby then interval '45 seconds' else interval '3 minutes' end;
$f$;

-- the public lobbies, and the public quizzes that have begun and still have a place
create or replace function public.lq_list() returns jsonb language sql stable security definer set search_path to '' as $f$
  select jsonb_build_object('v', 3, 'open', coalesce((select jsonb_agg(to_jsonb(x) order by (x.here >= x.max), x.here desc, x.age) from (select g.code, g.subj, cardinality(g.qs) n, g.host, public.lq_here(g.id, true) here, g.maxp max,
      floor(extract(epoch from now() - g.at))::int age from public.lq_games g where g.pub and g.ph = 'lobby' and g.seen > now() - interval '30 seconds' order by g.at desc limit 24) x), '[]'::jsonb),
    'live', coalesce((select jsonb_agg(to_jsonb(x) order by x.qi, x.here desc) from (select g.code, g.subj, cardinality(g.qs) n, g.host, public.lq_here(g.id, false) here, g.maxp max, greatest(g.qi, 0) + 1 qi
      from public.lq_games g where g.pub and g.ph not in ('lobby','end') and g.at > now() - interval '2 hours' and g.seen > now() - interval '2 minutes' and cardinality(g.qs) - g.qi > 3 order by g.at desc limit 12) x where x.here < x.max), '[]'::jsonb),
    'busy', (select count(*) from public.lq_games g where g.pub and g.ph not in ('lobby','end') and g.at > now() - interval '2 hours'));
$f$;

-- how it is played: seconds for each question, what counts, teams. The host sets it while everybody is still arriving
create or replace function public.lq_set(p_game uuid, p_host text, p_secs integer, p_mode text, p_teams integer) returns text language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; n int := case when p_teams between 2 and 4 then p_teams else 0 end;
begin
  select * into g from public.lq_games where id = p_game and host_hash = public.com_hash(p_host) for update; if not found or g.ph <> 'lobby' then return 'no'; end if;
  update public.lq_games set secs = least(greatest(coalesce(p_secs, 20), 10), 90), mode = 'fast', teams = n where id = g.id;
  update public.lq_players p set run = 0, bon = 0, team = case when n = 0 then 0 else ((x.i - 1) % n) + 1 end from (select id, row_number() over (order by off, at) i from public.lq_players where game = g.id) x where x.id = p.id;
  perform public.lq_push(g.id, ''); return 'ok';
end $f$;
-- whoever arrives goes to the smallest team
create or replace function public.lq_team() returns trigger language plpgsql set search_path to '' as $f$
declare n int;
begin
  select teams into n from public.lq_games where id = new.game;
  if n > 0 then select i into new.team from generate_series(1, n) i order by (select count(*) from public.lq_players where game = new.game and team = i and not off), i limit 1; end if; return new;
end $f$;
drop trigger if exists lq_team on public.lq_players; create trigger lq_team before insert on public.lq_players for each row execute function public.lq_team();

create or replace function public.lq_join(p_code text, p_name text, p_device text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare d text := public.com_hash(p_device); g public.lq_games; p public.lq_players; nm text := public.lq_name(p_name); b text; i int := 1; k uuid; tk text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  select * into g from public.lq_games where code = regexp_replace(coalesce(p_code, ''), '\D', '', 'g') and ph <> 'end'; if not found then return jsonb_build_object('err', 'none'); end if;
  if exists (select 1 from public.lq_players where game = g.id and dev = d and barred) then return jsonb_build_object('err', 'out'); end if;
  select * into p from public.lq_players where game = g.id and dev = d and not off and seen < now() - interval '10 seconds' order by seen desc limit 1;
  if p_name is null then      -- only asks whether the code is right and whether there is a place
    if p.id is null and public.lq_here(g.id, g.ph = 'lobby') >= g.maxp then return jsonb_build_object('err', 'full'); end if;
    return jsonb_build_object('game', g.id, 'subj', g.subj, 'title', g.title, 'n', cardinality(g.qs), 'host', g.host, 'ph', g.ph); end if;
  if nm is null and (p.id is null or g.ph = 'lobby') then return jsonb_build_object('err', 'name'); end if;
  if p.id is null and public.com_take(d, 'lq_join', 1, 200) < 1 then return jsonb_build_object('err', 'limit'); end if;
  perform 1 from public.lq_games where id = g.id for update;                                          -- one after the other, so that the last place is given once
  if p.id is null and public.lq_here(g.id, g.ph = 'lobby') >= g.maxp then return jsonb_build_object('err', 'full'); end if;
  b := nm; while exists (select 1 from public.lq_players where game = g.id and not off and lower(name) = lower(nm) and id is distinct from p.id) loop i := i + 1; nm := b || ' ' || i; end loop;
  if p.id is not null then      -- the same phone comes back: it keeps its points, and before the start it may take another name
    update public.lq_players set tok = public.com_hash(tk), seen = now(), name = case when g.ph = 'lobby' then nm else name end where id = p.id returning name into nm;
    return jsonb_build_object('game', g.id, 'player', p.id, 'token', tk, 'name', nm, 'back', true); end if;
  insert into public.lq_players(game, tok, dev, name) values (g.id, public.com_hash(tk), d, nm) returning id into k;
  if g.ph = 'lobby' then perform public.lq_push(g.id, 'h-'); if public.lq_here(g.id, true) <= 15 then perform public.lq_push(g.id, ''); end if; end if;      -- in a small group everybody sees the others arrive
  return jsonb_build_object('game', g.id, 'player', k, 'token', tk, 'name', nm);
end $f$;

create or replace function public.lq_state(p_game uuid, p_player uuid default null, p_token text default null, p_host text default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; p public.lq_players; h boolean := false; t timestamptz; o jsonb; q int;
begin
  if p_host is not null then
    if not exists (select 1 from public.lq_games where id = p_game and host_hash = public.com_hash(p_host)) then return jsonb_build_object('ph', 'gone'); end if;
    h := true; update public.lq_games set seen = now() where id = p_game and seen < now() - interval '4 seconds'; end if;
  if p_player is not null then
    select * into p from public.lq_players where id = p_player and game = p_game and tok = public.com_hash(p_token); if not found then return jsonb_build_object('ph', 'gone'); end if;
    if p.off then return jsonb_build_object('ph', 'out'); end if; update public.lq_players set seen = now() where id = p.id and seen < now() - interval '4 seconds'; end if;
  if not h and p_player is null then raise exception 'bad code'; end if;
  perform public.lq_tick(p_game);
  select * into g from public.lq_games where id = p_game; if not found then return jsonb_build_object('ph', 'gone'); end if; t := clock_timestamp(); q := g.qi + 1;
  o := jsonb_build_object('v', 3, 'sec', g.secs, 'mode', g.mode, 'teams', g.teams, 'ph', g.ph, 'qi', g.qi, 'n', cardinality(g.qs), 'hold', g.hold, 'host', g.host, 'subj', g.subj, 'code', g.code, 'pub', g.pub, 'max', g.maxp, 'away', g.seen < now() - interval '45 seconds',
    'np', (select count(*) from public.lq_players where game = g.id and not off and (g.ph <> 'lobby' or seen > now() - interval '45 seconds')), 'left', case when g.ph in ('lobby','end') then null else greatest(0, round(extract(epoch from g.t1 - t) * 1000)::int) end);
  if g.title is not null then o := o || jsonb_build_object('title', g.title); end if;
  if g.ph in ('read','ask','show') then o := o || jsonb_build_object('q', g.qs[q], 'x2', g.qi = any(g.dbl)); if jsonb_typeof(g.own->g.qi) = 'object' then o := o || jsonb_build_object('oq', (g.own->g.qi) - 'y'); end if; end if;
  if g.ph in ('show','board') and q < cardinality(g.qs) then      -- the next question comes along early, so that nobody has to wait for it
    o := o || jsonb_build_object('nq', g.qs[q + 1], 'nx2', q = any(g.dbl)); if jsonb_typeof(g.own->q) = 'object' then o := o || jsonb_build_object('noq', (g.own->q) - 'y'); end if; end if;
  if g.ph = 'ask' then o := o || jsonb_build_object('na', (select count(*) from public.lq_answers where game = g.id and qi = g.qi)); end if;
  if g.ph = 'show' then o := o || jsonb_build_object('right', g.ans[q], 'cnt', (select jsonb_agg(coalesce(c.n, 0) order by i) from generate_series(0, 3) i left join (select pick, count(*) n from public.lq_answers where game = g.id and qi = g.qi group by pick) c on c.pick = i)); end if;
  if g.ph in ('show','board','end') then o := o || jsonb_build_object('top', (select coalesce(jsonb_agg(jsonb_build_object('name', x.name, 'pts', x.pts, 'rk', x.rk, 'rk0', x.rk0, 'got', x.got, 'ok', x.ok, 'team', x.team, 'run', x.run) order by x.rk, x.at), '[]'::jsonb)
      from (select * from public.lq_players where game = g.id and not off and rk is not null order by rk, at limit case when g.ph = 'end' then 10 else 5 end) x)); end if;
  if g.teams > 0 and g.ph in ('show','board','end') then o := o || jsonb_build_object('tm', (select coalesce(jsonb_agg(jsonb_build_array(x.team, x.a, x.n) order by x.a desc, x.team), '[]'::jsonb) from (select team, round(avg(pts))::int a, count(*) n from public.lq_players where game = g.id and not off and team > 0 group by team) x)); end if;
  if g.ph = 'lobby' then o := o || jsonb_build_object('who', (select coalesce(jsonb_agg(case when h then jsonb_build_array(x.name, x.id, x.team) else jsonb_build_array(x.name, null, x.team) end order by x.at), '[]'::jsonb)
      from (select * from public.lq_players where game = g.id and not off and seen > now() - interval '45 seconds' order by at desc limit case when h then 150 else 40 end) x)); end if;
  -- while the quiz runs, the host sees how everybody is doing: name, id, points, right answers, place, one sign for each question so far (1 right, 0 wrong, - nothing), has he answered this one, is he still here
  if h and g.ph in ('read','ask','show','board') then o := o || jsonb_build_object('pl', (select coalesce(jsonb_agg(jsonb_build_array(p2.name, p2.id, p2.pts, p2.ok, p2.rk, coalesce(x.r, ''), coalesce(x.a, false), p2.seen > now() - interval '15 seconds') order by p2.pts desc, p2.at), '[]'::jsonb)
      from public.lq_players p2 left join lateral (select string_agg(case when a.qi is null then '-' when a.pts > 0 then '1' else '0' end, '' order by i) filter (where i < g.qi or g.ph in ('show','board')) r, bool_or(i = g.qi and a.qi is not null) a
        from generate_series(0, g.qi) i left join public.lq_answers a on a.game = g.id and a.qi = i and a.player = p2.id) x on true where p2.game = g.id and not p2.off)); end if;
  -- the report for the host: for each player the name, right answers, points, what he chose in each question ('-' = nothing) and how long he took on average
  if h and g.ph = 'end' then o := o || jsonb_build_object('all', (select coalesce(jsonb_agg(jsonb_build_array(p2.name, p2.ok, p2.pts, (select string_agg(coalesce(a.pick::text, '-'), '' order by i) from generate_series(0, g.qi) i left join public.lq_answers a on a.game = g.id and a.qi = i and a.player = p2.id),
        (select round(avg(a.ms))::int from public.lq_answers a where a.game = g.id and a.player = p2.id)) order by p2.rk, p2.at), '[]'::jsonb) from public.lq_players p2 where p2.game = g.id and not p2.off and p2.rk is not null),
      'per', (select jsonb_agg(coalesce(c.n, 0) order by i) from generate_series(0, cardinality(g.qs) - 1) i left join (select qi, count(*) n from public.lq_answers where game = g.id and pts > 0 group by qi) c on c.qi = i), 'qs', to_jsonb(g.qs), 'ans', to_jsonb(g.ans)); end if;
  if g.ph = 'end' and g.own is not null then o := o || jsonb_build_object('own', g.own); end if;
  if p_player is not null then
    select * into p from public.lq_players where id = p_player;
    o := o || jsonb_build_object('me', jsonb_build_object('name', p.name, 'team', p.team, 'run', p.run, 'bon', p.bon, 'pts', p.pts, 'ok', p.ok, 'got', p.got, 'rk', p.rk, 'rk0', p.rk0, 'pick', (select pick from public.lq_answers where game = g.id and qi = g.qi and player = p.id)));
    if g.ph in ('show','board') and p.rk > 1 then o := o || jsonb_build_object('next', (select jsonb_build_array(x.name, x.pts - p.pts) from public.lq_players x where x.game = g.id and not x.off and x.pts > p.pts order by x.pts, x.at limit 1)); end if;
    if g.ph = 'end' then o := o || jsonb_build_object('mine', (select coalesce(jsonb_agg(jsonb_build_array(g.qs[i + 1], a.pick, g.ans[i + 1]) order by i), '[]'::jsonb) from generate_series(0, g.qi) i left join public.lq_answers a on a.game = g.id and a.qi = i and a.player = p.id)); end if;
  end if;
  return o;
end $f$;

create or replace function public.lq_answer(p_game uuid, p_player uuid, p_token text, p_qi integer, p_pick integer, p_ms integer) returns text language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; e int; m int; s int := 0; t timestamptz := clock_timestamp();
begin
  if p_pick is null or p_pick not between 0 and 3 then raise exception 'bad answer'; end if;
  if not exists (select 1 from public.lq_players where id = p_player and game = p_game and tok = public.com_hash(p_token) and not off) then raise exception 'bad code'; end if;
  update public.lq_players set seen = now() where id = p_player and seen < now() - interval '4 seconds';
  select * into g from public.lq_games where id = p_game; if g.ph = 'read' or (g.ph = 'board' and t >= g.t1) then perform public.lq_tick(p_game); perform public.lq_tick(p_game); select * into g from public.lq_games where id = p_game; end if;
  if g.ph <> 'ask' or g.qi <> p_qi then return 'late'; end if;
  e := round(extract(epoch from t - g.t0) * 1000); m := least(greatest(coalesce(p_ms, e), e - 1500, 0), g.secs * 1000);    -- up to 1.5 seconds of a slow line are forgiven
  if g.ans[p_qi + 1] = p_pick then s := 1;      /* how many points it is, is known when the time is over (lq_tick) */ end if;
  insert into public.lq_answers(game, qi, player, pick, ms, pts) values (p_game, p_qi, p_player, p_pick, m, s) on conflict do nothing;
  perform public.lq_push(p_game, 'h-', jsonb_build_object('qi', p_qi, 'na', (select count(*) from public.lq_answers where game = p_game and qi = p_qi)));
  perform public.lq_tick(p_game); return 'ok';
end $f$;

create or replace function public.lq_host(p_game uuid, p_host text, p_act text, p_player uuid default null) returns text language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; t timestamptz := clock_timestamp();
begin
  select * into g from public.lq_games where id = p_game and host_hash = public.com_hash(p_host) for update; if not found then raise exception 'bad code'; end if;
  if p_act = 'start' then if g.ph <> 'lobby' then return 'ok'; end if; if not exists (select 1 from public.lq_players where game = g.id and not off) then return 'empty'; end if;
    update public.lq_games set ph = 'board', qi = -1, t0 = t, t1 = t + interval '3 seconds', seen = now() where id = g.id;                    -- "get ready", so that every phone is there for the first question
  elsif p_act = 'next' then if g.ph in ('ask','show','board') then update public.lq_games set t1 = case when g.ph = 'ask' then t - interval '1 second' else t end, hold = false where id = g.id; perform public.lq_tick(g.id); return 'ok'; end if;
  elsif p_act = 'hold' then if g.ph in ('show','board') and g.qi >= 0 then update public.lq_games set hold = not g.hold, t1 = case when g.hold then t + interval '1500 milliseconds' else g.t1 end where id = g.id; end if;
  elsif p_act = 'kick' then update public.lq_players set off = true, barred = true where id = p_player and game = g.id;
  elsif p_act in ('pub','priv') then if g.ph = 'lobby' then update public.lq_games set pub = p_act = 'pub' and g.own is null where id = g.id; end if;
  elsif p_act = 'end' then if g.ph = 'lobby' then perform public.lq_push(g.id, ''); delete from public.lq_games where id = g.id; return 'ok'; end if;
    if g.ph in ('read','ask') then delete from public.lq_answers where game = g.id and qi = g.qi; end if;                                      -- a question that wasn't finished doesn't count
    if g.ph <> 'end' then update public.lq_games set ph = 'end', qi = case when g.ph in ('read','ask') then g.qi - 1 else g.qi end, t1 = null, hold = false where id = g.id; end if;
  else raise exception 'bad action'; end if;
  perform public.lq_push(g.id, ''); return 'ok';
end $f$;

create or replace function public.lq_leave(p_game uuid, p_player uuid, p_token text) returns void language plpgsql security definer set search_path to '' as $f$
begin update public.lq_players set off = true where id = p_player and game = p_game and tok = public.com_hash(p_token); if found then perform public.lq_push(p_game, 'h-'); end if; end $f$;

revoke all on function public.lq_name(text), public.lq_tick(uuid), public.lq_ok(text,text[],integer[],integer[]), public.lq_code(), public.lq_push(uuid,text,jsonb), public.lq_own(jsonb,integer[]), public.lq_here(uuid,boolean) from public, anon, authenticated;
revoke all on function public.lq_open(text,text,text,boolean,integer,text[],integer[],integer[],jsonb,text,uuid,text), public.lq_new(text,text,text,boolean,text[],integer[],integer[]), public.lq_again(uuid,text,text,text[],integer[],integer[]), public.lq_list(), public.lq_join(text,text,text), public.lq_state(uuid,uuid,text,text),
  public.lq_answer(uuid,uuid,text,integer,integer,integer), public.lq_host(uuid,text,text,uuid), public.lq_leave(uuid,uuid,text) from public;
grant execute on function public.lq_open(text,text,text,boolean,integer,text[],integer[],integer[],jsonb,text,uuid,text), public.lq_new(text,text,text,boolean,text[],integer[],integer[]), public.lq_again(uuid,text,text,text[],integer[],integer[]), public.lq_list(), public.lq_join(text,text,text), public.lq_state(uuid,uuid,text,text),
  public.lq_answer(uuid,uuid,text,integer,integer,integer), public.lq_host(uuid,text,text,uuid), public.lq_leave(uuid,uuid,text) to anon, authenticated;

-- every hour: quizzes that ended or were left are deleted, with their names and answers
do $d$ begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('live-quiz-tidy', '17 * * * *', $c$delete from public.lq_games where at < now() - interval '20 hours' or (ph in ('lobby','end') and seen < now() - interval '3 hours')$c$);
  end if;
end $d$;

-- 2 Jan 2027, migration live_quiz_pictures_names_times_teams: 5 to 180 seconds for a question, 2 to 20 teams (lq_set);
-- lq_players.av is the picture a player chose ('a0' to 'a39', see quiz/art/faces.webp): lq_state gives it in who, top, pl and me;
-- lq_me(p_game, p_player, p_token, p_name, p_av) changes the picture, and the name while the quiz waits for its start.
alter table public.lq_players add column if not exists av text not null default '';
