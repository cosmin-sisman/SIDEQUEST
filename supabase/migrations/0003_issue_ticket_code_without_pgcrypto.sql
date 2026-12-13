-- issue_ticket ran with search_path = public and could not see pgcrypto's gen_random_bytes (schema extensions),
-- so every call failed and the engine paid the "prize ran out" fallback. Build the code from gen_random_uuid() instead.
create or replace function public.issue_ticket(p_fan uuid, p_reward text, p_source text, p_quest text default null)
returns public.tickets
language plpgsql
set search_path to 'public'
as $function$
declare r public.rewards; t public.tickets; c text; u bytea; tries int := 0;
begin
  update rewards set held = held + 1
    where id = p_reward and status = 'live' and (stock is null or stock - held > 0)
    returning * into r;
  if not found then return null; end if;
  loop
    u := uuid_send(gen_random_uuid());
    select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ', 1 + (get_byte(u, i) % 24), 1), '' order by i) into c
      from generate_series(0, 5) as i;
    c := substr(c, 1, 3) || '-' || substr(c, 4, 3);
    begin
      insert into tickets (code, fan_id, reward_id, source, quest_id, expires_at)
        values (c, p_fan, p_reward, p_source, p_quest, now() + make_interval(mins => coalesce(r.hold_minutes, 60)))
        returning * into t;
      return t;
    exception when unique_violation then
      tries := tries + 1;
      if tries > 5 then raise; end if;
    end;
  end loop;
end $function$;
revoke execute on function public.issue_ticket(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.issue_ticket(uuid, text, text, text) to service_role;
