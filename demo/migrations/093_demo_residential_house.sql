-- The estate's house on the Dashboard (Premises) in Ukrainian: "Житловий будинок" instead of "Будинок власника"
-- (the user, 2026-12-18). The card's Ukrainian title only (migration 060 set it); a title someone has changed
-- since is left alone. Idempotent.
UPDATE dashboard_cards
   SET titles = jsonb_set(titles, '{uk}', '"Житловий будинок"'), updated_at = now()
 WHERE titles ->> 'uk' = 'Будинок власника';
