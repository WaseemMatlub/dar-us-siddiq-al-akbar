-- "Contact us": a short message from the app to its admins. Applied to the project as the migration "app_notes".
-- No email or phone number is asked for; the sender's username is kept only if they have one and its code is right. Five a day for each phone, and finished ones are deleted after 60 days.
create table public.app_notes (id bigint generated always as identity primary key, dev text not null, pid uuid references public.profiles(id) on delete set null, kind text not null check (kind in ('ask','wrong','idea')), body text not null check (char_length(body) between 3 and 1500), done boolean not null default false, at timestamptz not null default now());
create index app_notes_open on public.app_notes(id) where not done; create index app_notes_pid on public.app_notes(pid) where pid is not null;
alter table public.app_notes enable row level security; revoke all on public.app_notes from anon, authenticated;
create function public.fb_send(p_device text, p_kind text, p_body text, p_id uuid default null, p_secret text default null) returns text language plpgsql security definer set search_path to '' as $$
declare d text := public.com_hash(p_device); b text := trim(regexp_replace(coalesce(p_body,''), '\n{3,}', E'\n\n', 'g'));
begin
  if p_kind not in ('ask','wrong','idea') then raise exception 'bad note'; end if; if char_length(b) < 3 then return 'short'; end if; if char_length(b) > 1500 then return 'long'; end if;
  if public.com_take(d, 'note', 1, 5) < 1 then return 'limit'; end if;
  insert into public.app_notes(dev, pid, kind, body) values (d, public.mj_who(p_id, p_secret), p_kind, b);
  delete from public.app_notes where done and at < now() - interval '60 days'; return 'ok';
end $$;
create function public.fb_list(p_id uuid, p_secret text) returns jsonb language plpgsql security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret); if not public.mj_mod(p_id) then raise exception 'not a moderator'; end if;
  return coalesce((select jsonb_agg(x) from (select n.id, n.kind as k, n.body as b, a.username as u, extract(epoch from now() - n.at)::int as s from public.app_notes n left join public.profiles a on a.id = n.pid where not n.done order by n.id limit 100) x), '[]'::jsonb);
end $$;
create function public.fb_done(p_id uuid, p_secret text, p_note bigint) returns boolean language plpgsql security definer set search_path to '' as $$
begin perform public.pf_auth(p_id, p_secret); if not public.mj_mod(p_id) then raise exception 'not a moderator'; end if; update public.app_notes set done = true where id = p_note; return found; end $$;
revoke all on function public.fb_send(text,text,text,uuid,text), public.fb_list(uuid,text), public.fb_done(uuid,text,bigint) from public;
grant execute on function public.fb_send(text,text,text,uuid,text), public.fb_list(uuid,text), public.fb_done(uuid,text,bigint) to anon, authenticated;
