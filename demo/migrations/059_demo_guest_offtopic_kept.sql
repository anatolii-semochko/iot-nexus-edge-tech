-- The guests' off-topic questions kept too (the user, 2026-11-17): what visitors ask besides the system
-- is part of the owner's analysis. The assistant still declines them (prompts/guest.md); only the
-- deletion of the turn stops (relevantOnly, ai/agent.ts).
UPDATE system_settings
   SET value = value || '{"relevantOnly": false}'::jsonb,
       updated_at = now()
 WHERE key = 'guest';
