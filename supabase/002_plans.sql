-- Renames the paid plans to Starter, Plus and Pro. Run once in the Supabase SQL editor after schema.sql.
alter table public.organizations drop constraint if exists organizations_plan_check;
update public.organizations set plan = case plan when 'practice' then 'starter' when 'perform' then 'pro' else plan end;
alter table public.organizations add constraint organizations_plan_check check (plan in ('free','starter','plus','pro'));
