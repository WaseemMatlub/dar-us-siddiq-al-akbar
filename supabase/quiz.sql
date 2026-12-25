-- Live quiz: one device opens it, the others join with a code or from the public list.
-- The server keeps the time and the points. A game moves on by itself whenever anybody asks for its state,
-- so it doesn't hang when the host's phone goes to sleep. Only ids of our own reviewed questions are kept
-- (data/live_quiz.json; the letter after the id is the order of the four answers), never a text somebody typed,
-- except the players' names, which are checked.
-- Everything is deleted after a day. Tables have no policies: all access is through the functions below.

create table if not exists public.lq_games(
  id uuid primary key default gen_random_uuid(), code text not null, host_hash text not null, dev text not null, host text not null, pub boolean not null default false,
  subj text not null, qs text[] not null, ans smallint[] not null, dbl smallint[] not null default '{}',
  ph text not null default 'lobby' check (ph in ('lobby','read','ask','show','board','end')), qi smallint not null default -1, t0 timestamptz, t1 timestamptz,
  hold boolean not null default false, seen timestamptz not null default now(), at timestamptz not null default now());
create unique index if not exists lq_games_code on public.lq_games(code) where ph <> 'end';
create index if not exists lq_games_open on public.lq_games(seen) where pub and ph = 'lobby';
create table if not exists public.lq_players(
  id uuid primary key default gen_random_uuid(), game uuid not null references public.lq_games(id) on delete cascade, tok text not null, dev text not null, name text not null,
  pts integer not null default 0, ok smallint not null default 0, got integer not null default 0, rk smallint, rk0 smallint, off boolean not null default false,
  seen timestamptz not null default now(), at timestamptz not null default now());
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

-- moves a game to its next step when its time has come; whoever asks first does it, the others go on without waiting
create or replace function public.lq_tick(p_game uuid) returns void language plpgsql set search_path to '' as $f$
declare g public.lq_games; h public.lq_games; t timestamptz := clock_timestamp(); due boolean;
begin
  select * into g from public.lq_games where id = p_game; if not found or g.ph in ('lobby','end') then return; end if;
  if g.hold and g.ph in ('show','board') and g.seen > t - interval '60 seconds' then return; end if;
  due := t >= g.t1 + case when g.ph = 'ask' then interval '400 milliseconds' else interval '0' end;
  if not due and g.ph = 'ask' then     -- everybody who is still here has answered
    due := exists (select 1 from public.lq_answers a where a.game = g.id and a.qi = g.qi) and not exists (select 1 from public.lq_players p where p.game = g.id and not p.off and p.seen > t - interval '12 seconds'
      and not exists (select 1 from public.lq_answers a where a.game = g.id and a.qi = g.qi and a.player = p.id)); end if;
  if not due then return; end if;
  select * into h from public.lq_games where id = p_game for update skip locked; if not found or h.ph <> g.ph or h.qi <> g.qi then return; end if;
  if g.ph = 'read' then
    update public.lq_games set ph = 'ask', t0 = case when t - g.t1 < interval '1500 milliseconds' then g.t1 else t end, t1 = case when t - g.t1 < interval '1500 milliseconds' then g.t1 else t end + interval '20 seconds' where id = g.id;
  elsif g.ph = 'ask' then
    update public.lq_players p set got = coalesce(x.pts, 0), pts = p.pts + coalesce(x.pts, 0), ok = p.ok + case when x.pts > 0 then 1 else 0 end, rk0 = p.rk
      from (select q.id, a.pts from public.lq_players q left join public.lq_answers a on a.game = q.game and a.qi = g.qi and a.player = q.id where q.game = g.id) x where x.id = p.id;
    update public.lq_players p set rk = r.k from (select id, rank() over (order by pts desc) k from public.lq_players where game = g.id and not off) r where r.id = p.id;
    update public.lq_games set ph = 'show', t0 = t, t1 = t + interval '9 seconds' where id = g.id;
  elsif g.ph = 'show' then
    if g.qi + 1 >= cardinality(g.qs) then update public.lq_games set ph = 'end', t0 = t, t1 = null, hold = false where id = g.id;
    else update public.lq_games set ph = 'board', t0 = t, t1 = t + interval '6 seconds', hold = false where id = g.id; end if;
  else update public.lq_games set ph = 'read', qi = g.qi + 1, t0 = t, t1 = t + interval '5 seconds', hold = false where id = g.id; end if;
end $f$;

-- 3 to 30 questions, each with the place of its right answer
create or replace function public.lq_ok(p_subj text, p_qs text[], p_ans integer[], p_dbl integer[]) returns boolean language sql immutable set search_path to '' as $f$
  select coalesce(p_subj ~ '^[a-z]{2,12}$' and cardinality(p_qs) between 3 and 30 and cardinality(p_ans) = cardinality(p_qs) and coalesce(cardinality(p_dbl), 0) <= cardinality(p_qs)
    and not exists (select 1 from unnest(p_qs) x where x is null or x !~ '^[0-9a-f]{8}[a-x]$') and not exists (select 1 from unnest(p_ans) x where x is null or x not between 0 and 3), false);
$f$;
create or replace function public.lq_code() returns text language plpgsql volatile set search_path to '' as $f$
declare c text; begin for i in 1..60 loop c := floor(random() * 900000 + 100000)::int::text; if not exists (select 1 from public.lq_games where code = c and ph <> 'end') then return c; end if; end loop; return null; end $f$;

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
  insert into public.lq_games(code, host_hash, dev, host, pub, subj, qs, ans, dbl) values (c, public.com_hash(tk), d, nm, coalesce(p_pub, false), p_subj, p_qs, p_ans, coalesce(p_dbl, '{}')) returning id into k;
  return jsonb_build_object('id', k, 'code', c, 'token', tk, 'host', nm);
end $f$;

-- another round with the people who are still here: same code, new questions, points from zero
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
  update public.lq_games set code = c, subj = p_subj, qs = p_qs, ans = p_ans, dbl = coalesce(p_dbl, '{}'), ph = 'lobby', qi = -1, t0 = null, t1 = null, hold = false, seen = now(), at = now() where id = g.id;
  return jsonb_build_object('code', c);
end $f$;

create or replace function public.lq_list() returns jsonb language sql stable security definer set search_path to '' as $f$
  select jsonb_build_object('open', coalesce((select jsonb_agg(to_jsonb(x) order by x.here desc, x.age) from (select g.code, g.subj, cardinality(g.qs) n, g.host, (select count(*) from public.lq_players p where p.game = g.id and not p.off and p.seen > now() - interval '45 seconds') here,
      floor(extract(epoch from now() - g.at))::int age from public.lq_games g where g.pub and g.ph = 'lobby' and g.seen > now() - interval '30 seconds' order by g.at desc limit 20) x), '[]'::jsonb),
    'busy', (select count(*) from public.lq_games g where g.pub and g.ph not in ('lobby','end') and g.at > now() - interval '2 hours'));
$f$;

create or replace function public.lq_join(p_code text, p_name text, p_device text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare d text := public.com_hash(p_device); g public.lq_games; p public.lq_players; nm text := public.lq_name(p_name); b text; i int := 1; k uuid; tk text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  select * into g from public.lq_games where code = regexp_replace(coalesce(p_code, ''), '\D', '', 'g') and ph <> 'end'; if not found then return jsonb_build_object('err', 'none'); end if;
  if p_name is null then return jsonb_build_object('game', g.id, 'subj', g.subj, 'n', cardinality(g.qs), 'host', g.host); end if;   -- only asks whether the code is right
  select * into p from public.lq_players where game = g.id and dev = d and not off and seen < now() - interval '10 seconds' order by seen desc limit 1;
  if nm is null and (p.id is null or g.ph = 'lobby') then return jsonb_build_object('err', 'name'); end if;
  if p.id is null and public.com_take(d, 'lq_join', 1, 200) < 1 then return jsonb_build_object('err', 'limit'); end if;
  if p.id is null and (select count(*) from public.lq_players where game = g.id and not off) >= 150 then return jsonb_build_object('err', 'full'); end if;
  b := nm; while exists (select 1 from public.lq_players where game = g.id and not off and lower(name) = lower(nm) and id is distinct from p.id) loop i := i + 1; nm := b || ' ' || i; end loop;
  if p.id is not null then      -- the same phone comes back: it keeps its points, and before the start it may take another name
    update public.lq_players set tok = public.com_hash(tk), seen = now(), name = case when g.ph = 'lobby' then nm else name end where id = p.id returning name into nm;
    return jsonb_build_object('game', g.id, 'player', p.id, 'token', tk, 'name', nm, 'back', true); end if;
  insert into public.lq_players(game, tok, dev, name) values (g.id, public.com_hash(tk), d, nm) returning id into k;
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
  o := jsonb_build_object('ph', g.ph, 'qi', g.qi, 'n', cardinality(g.qs), 'hold', g.hold, 'host', g.host, 'subj', g.subj, 'code', g.code, 'pub', g.pub, 'away', g.seen < now() - interval '45 seconds',
    'np', (select count(*) from public.lq_players where game = g.id and not off and (g.ph <> 'lobby' or seen > now() - interval '45 seconds')), 'left', case when g.ph in ('lobby','end') then null else greatest(0, round(extract(epoch from g.t1 - t) * 1000)::int) end);
  if g.ph in ('read','ask','show') then o := o || jsonb_build_object('q', g.qs[q], 'x2', g.qi = any(g.dbl)); end if;
  if g.ph = 'ask' then o := o || jsonb_build_object('na', (select count(*) from public.lq_answers where game = g.id and qi = g.qi)); end if;
  if g.ph = 'show' then o := o || jsonb_build_object('right', g.ans[q], 'cnt', (select jsonb_agg(coalesce(c.n, 0) order by i) from generate_series(0, 3) i left join (select pick, count(*) n from public.lq_answers where game = g.id and qi = g.qi group by pick) c on c.pick = i)); end if;
  if g.ph in ('board','end') then o := o || jsonb_build_object('top', (select coalesce(jsonb_agg(jsonb_build_object('name', x.name, 'pts', x.pts, 'rk', x.rk, 'rk0', x.rk0, 'got', x.got, 'ok', x.ok) order by x.rk, x.at), '[]'::jsonb)
      from (select * from public.lq_players where game = g.id and not off and rk is not null order by rk, at limit case when g.ph = 'end' then 10 else 5 end) x)); end if;
  if g.ph = 'lobby' then o := o || jsonb_build_object('who', (select coalesce(jsonb_agg(case when h then jsonb_build_array(x.name, x.id) else jsonb_build_array(x.name) end order by x.at), '[]'::jsonb)
      from (select * from public.lq_players where game = g.id and not off and seen > now() - interval '45 seconds' order by at desc limit case when h then 150 else 40 end) x)); end if;
  if h and g.ph = 'end' then o := o || jsonb_build_object('all', (select coalesce(jsonb_agg(jsonb_build_array(name, ok, pts) order by rk, at), '[]'::jsonb) from public.lq_players where game = g.id and not off and rk is not null),
      'per', (select jsonb_agg(coalesce(c.n, 0) order by i) from generate_series(0, cardinality(g.qs) - 1) i left join (select qi, count(*) n from public.lq_answers where game = g.id and pts > 0 group by qi) c on c.qi = i), 'qs', to_jsonb(g.qs)); end if;
  if p_player is not null then
    select * into p from public.lq_players where id = p_player;
    o := o || jsonb_build_object('me', jsonb_build_object('name', p.name, 'pts', p.pts, 'ok', p.ok, 'got', p.got, 'rk', p.rk, 'rk0', p.rk0, 'pick', (select pick from public.lq_answers where game = g.id and qi = g.qi and player = p.id)));
    if g.ph = 'board' and p.rk > 1 then o := o || jsonb_build_object('next', (select jsonb_build_array(x.name, x.pts - p.pts) from public.lq_players x where x.game = g.id and not x.off and x.pts > p.pts order by x.pts, x.at limit 1)); end if;
    if g.ph = 'end' then o := o || jsonb_build_object('mine', (select coalesce(jsonb_agg(jsonb_build_array(g.qs[i + 1], a.pick, g.ans[i + 1]) order by i), '[]'::jsonb) from generate_series(0, cardinality(g.qs) - 1) i left join public.lq_answers a on a.game = g.id and a.qi = i and a.player = p.id)); end if;
  end if;
  return o;
end $f$;

create or replace function public.lq_answer(p_game uuid, p_player uuid, p_token text, p_qi integer, p_pick integer, p_ms integer) returns text language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; e int; m int; s int := 0; t timestamptz := clock_timestamp();
begin
  if p_pick is null or p_pick not between 0 and 3 then raise exception 'bad answer'; end if;
  if not exists (select 1 from public.lq_players where id = p_player and game = p_game and tok = public.com_hash(p_token) and not off) then raise exception 'bad code'; end if;
  update public.lq_players set seen = now() where id = p_player and seen < now() - interval '4 seconds';
  select * into g from public.lq_games where id = p_game; if g.ph = 'read' then perform public.lq_tick(p_game); select * into g from public.lq_games where id = p_game; end if;
  if g.ph <> 'ask' or g.qi <> p_qi then return 'late'; end if;
  e := round(extract(epoch from t - g.t0) * 1000); m := least(greatest(coalesce(p_ms, e), e - 2500, 0), 20000);    -- up to 2.5 seconds of a slow line are forgiven
  if g.ans[p_qi + 1] = p_pick then s := round(1000 * (1 - m / 40000.0))::int * case when p_qi = any(g.dbl) then 2 else 1 end; end if;
  insert into public.lq_answers(game, qi, player, pick, ms, pts) values (p_game, p_qi, p_player, p_pick, m, s) on conflict do nothing;
  perform public.lq_tick(p_game); return 'ok';
end $f$;

create or replace function public.lq_host(p_game uuid, p_host text, p_act text, p_player uuid default null) returns text language plpgsql security definer set search_path to '' as $f$
declare g public.lq_games; t timestamptz := clock_timestamp();
begin
  select * into g from public.lq_games where id = p_game and host_hash = public.com_hash(p_host) for update; if not found then raise exception 'bad code'; end if;
  if p_act = 'start' then if g.ph <> 'lobby' then return 'ok'; end if; if not exists (select 1 from public.lq_players where game = g.id and not off) then return 'empty'; end if;
    update public.lq_games set ph = 'read', qi = 0, t0 = t, t1 = t + interval '5 seconds', seen = now() where id = g.id;
  elsif p_act = 'next' then if g.ph in ('ask','show','board') then update public.lq_games set t1 = t - interval '1 second', hold = false where id = g.id; perform public.lq_tick(g.id); end if;
  elsif p_act = 'hold' then if g.ph in ('show','board') then update public.lq_games set hold = not g.hold, t1 = case when g.hold then t + interval '1500 milliseconds' else g.t1 end where id = g.id; end if;
  elsif p_act = 'kick' then update public.lq_players set off = true where id = p_player and game = g.id;
  elsif p_act = 'end' then if g.ph = 'lobby' then delete from public.lq_games where id = g.id; else update public.lq_games set ph = 'end', t1 = null, hold = false where id = g.id; end if;
  else raise exception 'bad action'; end if;
  return 'ok';
end $f$;

create or replace function public.lq_leave(p_game uuid, p_player uuid, p_token text) returns void language sql security definer set search_path to '' as $f$
  update public.lq_players set off = true where id = p_player and game = p_game and tok = public.com_hash(p_token);
$f$;

revoke all on function public.lq_name(text), public.lq_tick(uuid), public.lq_ok(text,text[],integer[],integer[]), public.lq_code() from public, anon, authenticated;
revoke all on function public.lq_new(text,text,text,boolean,text[],integer[],integer[]), public.lq_again(uuid,text,text,text[],integer[],integer[]), public.lq_list(), public.lq_join(text,text,text), public.lq_state(uuid,uuid,text,text),
  public.lq_answer(uuid,uuid,text,integer,integer,integer), public.lq_host(uuid,text,text,uuid), public.lq_leave(uuid,uuid,text) from public;
grant execute on function public.lq_new(text,text,text,boolean,text[],integer[],integer[]), public.lq_again(uuid,text,text,text[],integer[],integer[]), public.lq_list(), public.lq_join(text,text,text), public.lq_state(uuid,uuid,text,text),
  public.lq_answer(uuid,uuid,text,integer,integer,integer), public.lq_host(uuid,text,text,uuid), public.lq_leave(uuid,uuid,text) to anon, authenticated;

-- every hour: quizzes that ended or were left are deleted, with their names and answers
do $d$ begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('live-quiz-tidy', '17 * * * *', $c$delete from public.lq_games where at < now() - interval '20 hours' or (ph in ('lobby','end') and seen < now() - interval '3 hours')$c$);
  end if;
end $d$;
