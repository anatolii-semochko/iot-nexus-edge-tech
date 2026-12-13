-- The demo's AI on, guests included (the user, 2026-11-10): every assistant instance without a connection
-- gets the default one (006 ran before the .env OPENAI_* connection existed on the server - all of them
-- stayed off, the schedules skipped). The budgets inside OpenAI's complimentary daily tokens for the mini
-- models (2.5M a day on usage tiers 1-2, the lower one - help.openai.com 10306912):
--  - the guests (one shared account): ~1/4 of it - 600 000 a day (~20-40 questions with tools);
--  - the connection as a whole: 2 400 000 - the schedules (~440 000 a day: day plan, heating plan, the
--    daily report) and the guests can never leave the free pool.
BEGIN;

UPDATE ai_instances
SET connection_id = (SELECT id FROM ai_connections WHERE is_default AND enabled ORDER BY id LIMIT 1), updated_at = now()
WHERE connection_id IS NULL
  AND EXISTS (SELECT 1 FROM ai_connections WHERE is_default AND enabled);

UPDATE users SET ai_daily_tokens = 600000, updated_at = now()
WHERE username = 'guest' AND ai_daily_tokens IS DISTINCT FROM 600000;

UPDATE ai_connections SET daily_token_limit = 2400000, updated_at = now()
WHERE is_default AND daily_token_limit IS NULL;

COMMIT;
