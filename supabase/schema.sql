-- PracticePitch schema. Run once in the Supabase SQL editor.
-- Clients may only READ most tables. Writes go through the server (service role) after validation.
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  join_code text not null unique default substr(replace(gen_random_uuid()::text,'-',''),1,16),
  plan text not null default 'free' check (plan in ('free','starter','plus','pro')),
  plan_expires_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  org_id uuid not null references public.organizations on delete cascade,
  role text not null default 'rep' check (role in ('owner','manager','rep')),
  full_name text not null default '',
  email text not null default '',
  created_at timestamptz not null default now()
);
create table public.buyers (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  name text not null, title text not null default '', company text not null default '',
  call_type text not null default 'Cold call', difficulty text not null default 'Medium',
  brief text not null, opening text not null default 'Hello?',
  created_at timestamptz not null default now()
);
create table public.scorecards (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  name text not null,
  criteria jsonb not null check (jsonb_typeof(criteria) = 'array'),
  created_at timestamptz not null default now()
);
create table public.deals (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  owner_id uuid not null references public.profiles on delete cascade,
  name text not null, account text not null default '',
  stage text not null default 'Discovery', value numeric(14,2) not null default 0 check (value >= 0),
  notes text not null default '', coaching jsonb,
  created_at timestamptz not null default now()
);
create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  user_id uuid not null references public.profiles on delete cascade,
  kind text not null check (kind in ('roleplay','call')),
  title text not null,
  buyer jsonb, scorecard jsonb not null,
  transcript jsonb not null default '[]',
  status text not null default 'active' check (status in ('active','scored')),
  score int check (score between 0 and 100),
  review jsonb, language text not null default 'English',
  deal_id uuid references public.deals on delete set null,
  audio_path text, assignment_id uuid,
  created_at timestamptz not null default now()
);
create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  user_id uuid not null references public.profiles on delete cascade,
  buyer_key text not null, scorecard_key text not null, title text not null,
  due_date date, completed_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.sessions add foreign key (assignment_id) references public.assignments on delete set null;
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles on delete cascade,
  body text not null, href text, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.usage (
  org_id uuid not null references public.organizations on delete cascade,
  month text not null, kind text not null, used int not null default 0,
  primary key (org_id, month, kind)
);
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations on delete cascade,
  plan text not null, reference text not null unique, expires_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null, name text not null, email text not null, company text, topic text, message text,
  created_at timestamptz not null default now()
);
create index on public.profiles (org_id);
create index on public.buyers (org_id);
create index on public.scorecards (org_id);
create index on public.deals (org_id, owner_id);
create index on public.sessions (org_id, user_id, created_at desc);
create index on public.assignments (org_id, user_id);
create index on public.notifications (user_id, created_at desc);

create or replace function public.my_org() returns uuid language sql stable security definer set search_path = '' as
$$ select org_id from public.profiles where id = auth.uid() $$;
create or replace function public.is_manager() returns boolean language sql stable security definer set search_path = '' as
$$ select exists(select 1 from public.profiles where id = auth.uid() and role in ('owner','manager')) $$;

-- Atomic usage counter; only the server may call it.
create or replace function public.consume(p_org uuid, p_kind text, p_limit int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare m text := to_char(now() at time zone 'utc','YYYY-MM');
begin
  if p_limit <= 0 then return false; end if;
  insert into public.usage(org_id, month, kind, used) values (p_org, m, p_kind, 0) on conflict do nothing;
  update public.usage set used = used + 1 where org_id = p_org and month = m and kind = p_kind and used < p_limit;
  return found;
end $$;
revoke all on function public.consume(uuid,text,int) from public, anon, authenticated;
grant execute on function public.consume(uuid,text,int) to service_role;

-- Every new user gets their own organisation. Joining another one uses the join code (server side).
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
declare o uuid;
begin
  insert into public.organizations(name)
    values (left(coalesce(nullif(new.raw_user_meta_data->>'company',''), 'My team'), 80)) returning id into o;
  insert into public.profiles(id, org_id, role, full_name, email)
    values (new.id, o, 'owner', left(coalesce(new.raw_user_meta_data->>'full_name',''), 100), coalesce(new.email,''));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.buyers enable row level security;
alter table public.scorecards enable row level security;
alter table public.deals enable row level security;
alter table public.sessions enable row level security;
alter table public.assignments enable row level security;
alter table public.notifications enable row level security;
alter table public.usage enable row level security;
alter table public.payments enable row level security;
alter table public.leads enable row level security;  -- no policies: server only

create policy org_read on public.organizations for select to authenticated using (id = public.my_org());
create policy profile_read on public.profiles for select to authenticated using (org_id = public.my_org());
create policy buyer_read on public.buyers for select to authenticated using (org_id = public.my_org());
create policy scorecard_read on public.scorecards for select to authenticated using (org_id = public.my_org());
create policy deal_read on public.deals for select to authenticated using (org_id = public.my_org() and (owner_id = auth.uid() or public.is_manager()));
create policy session_read on public.sessions for select to authenticated using (org_id = public.my_org() and (user_id = auth.uid() or public.is_manager()));
create policy assignment_read on public.assignments for select to authenticated using (org_id = public.my_org() and (user_id = auth.uid() or public.is_manager()));
create policy note_read on public.notifications for select to authenticated using (user_id = auth.uid());
create policy usage_read on public.usage for select to authenticated using (org_id = public.my_org());
create policy payment_read on public.payments for select to authenticated using (org_id = public.my_org() and public.is_manager());

-- Reps must not read the organisation join code.
revoke select on public.organizations from anon, authenticated;
grant select (id, name, plan, plan_expires_at, created_at) on public.organizations to authenticated;

-- Private bucket for call recordings; only the server reads and writes it.
insert into storage.buckets (id, name, public) values ('calls','calls',false) on conflict do nothing;
