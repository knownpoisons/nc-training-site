-- AI level check-in (based on Every's Eight Levels of AI Adoption).
-- Generic across NotContent trainings: `client` + `round` let the same table track
-- before/after for Two Palms now and any future engagement.
-- Service-role only: RLS on, no policies. Run once in the Supabase SQL editor.

create table if not exists nc_ai_level (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  client text not null,
  round text not null,
  name text not null,
  level int,
  range_low int,
  range_high int,
  confidence text,
  work_chats int,
  connector_chats int,
  artifacts int,
  skills_used text,
  doing_well text,
  holding_back text,
  try_this text,
  skills_installed int not null,
  scheduled_tasks int not null,
  sound_right text not null,
  card text not null
);

alter table nc_ai_level enable row level security;

create index if not exists nc_ai_level_client_round_idx on nc_ai_level (client, round, created_at desc);
