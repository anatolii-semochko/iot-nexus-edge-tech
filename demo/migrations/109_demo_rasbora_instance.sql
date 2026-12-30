-- A fresh install: 006 adds the whole system's assistant under its earlier key after the core's migration 119 has
-- moved the keys - moved over here (nothing to do on a running stack).
UPDATE ai_instances SET instance_key = 'rasbora' WHERE instance_key = 'nexus-edge';
