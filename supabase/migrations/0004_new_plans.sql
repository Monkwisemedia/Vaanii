-- Vaanii — new plan lineup (AI Starter / AI Business / AI Growth 360).
-- Run this once in Supabase Dashboard → SQL Editor → New query → Run.
-- Without it, checkout fails because the old tier check only allows
-- 'starter' / 'growth' / 'scale'.

alter table public.subscriptions drop constraint if exists subscriptions_tier_check;
alter table public.subscriptions add constraint subscriptions_tier_check
  check (tier in ('starter', 'growth', 'scale', 'ai-starter', 'ai-business', 'ai-growth-360'));

-- Plans are no longer split by channel, so stop forcing a value in.
alter table public.subscriptions alter column channel drop not null;
alter table public.subscriptions alter column channel drop default;
