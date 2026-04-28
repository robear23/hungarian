-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor > New query)
-- These are additive changes — your existing data is preserved

-- 1. Add curriculum tracking columns to the lessons table
ALTER TABLE hungarian_lessons
  ADD COLUMN IF NOT EXISTS stage_number    integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS lesson_in_stage integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS grammar_concept text;

-- 2. Table to log user queries and bot responses
CREATE TABLE IF NOT EXISTS user_queries (
  id                    bigserial PRIMARY KEY,
  created_at            timestamptz NOT NULL DEFAULT now(),
  telegram_update_id    bigint UNIQUE,
  user_message          text NOT NULL,
  bot_response          text NOT NULL,
  chat_id               text NOT NULL
);

-- 3. Table to persist Telegram polling offset across process restarts
CREATE TABLE IF NOT EXISTS bot_state (
  key   text PRIMARY KEY,
  value text NOT NULL
);

INSERT INTO bot_state (key, value)
VALUES ('last_update_id', '0')
ON CONFLICT (key) DO NOTHING;
