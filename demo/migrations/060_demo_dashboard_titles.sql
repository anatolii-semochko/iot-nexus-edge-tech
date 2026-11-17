-- The demo Dashboard's titles in the interface's languages (migration 112 of the core - a card's `titles`;
-- the user, 2026-11-17: the page titles - a hybrid, multilingual). Only cards whose titles nobody has set
-- yet; the aquariums' names stay names.
UPDATE dashboard_cards c
   SET titles = t.titles, updated_at = now()
  FROM (VALUES
  ('Accounting', '{"uk": "Бухгалтерія", "de": "Buchhaltung", "es": "Contabilidad"}'::jsonb),
  ('Aquariums', '{"uk": "Акваріуми", "de": "Aquarien", "es": "Acuarios"}'::jsonb),
  ('Bathroom', '{"uk": "Ванна кімната", "de": "Badezimmer", "es": "Baño"}'::jsonb),
  ('Bedroom', '{"uk": "Спальня", "de": "Schlafzimmer", "es": "Dormitorio"}'::jsonb),
  ('Electricity', '{"uk": "Електрика", "de": "Strom", "es": "Electricidad"}'::jsonb),
  ('Energy', '{"uk": "Енергетика", "de": "Energie", "es": "Energía"}'::jsonb),
  ('Energy Ledger', '{"uk": "Енергожурнал", "de": "Energiebuch", "es": "Libro de energía"}'::jsonb),
  ('Facility staff', '{"uk": "Технічний персонал", "de": "Haustechnik", "es": "Personal de mantenimiento"}'::jsonb),
  ('Field', '{"uk": "Поле", "de": "Feld", "es": "Campo"}'::jsonb),
  ('Garage', '{"uk": "Гараж", "de": "Garage", "es": "Garaje"}'::jsonb),
  ('Ground floor', '{"uk": "Перший поверх", "de": "Erdgeschoss", "es": "Planta baja"}'::jsonb),
  ('Guest WC', '{"uk": "Гостьовий туалет", "de": "Gäste-WC", "es": "Aseo de invitados"}'::jsonb),
  ('Hall', '{"uk": "Хол", "de": "Diele", "es": "Recibidor"}'::jsonb),
  ('Hangar', '{"uk": "Ангар", "de": "Hangar", "es": "Hangar"}'::jsonb),
  ('Hangar hall', '{"uk": "Зал ангара", "de": "Hangarhalle", "es": "Nave del hangar"}'::jsonb),
  ('Heating', '{"uk": "Опалення", "de": "Heizung", "es": "Calefacción"}'::jsonb),
  ('House', '{"uk": "Будинок", "de": "Haus", "es": "Casa"}'::jsonb),
  ('Kitchen-living room', '{"uk": "Кухня-вітальня", "de": "Wohnküche", "es": "Cocina-salón"}'::jsonb),
  ('Light', '{"uk": "Світло", "de": "Licht", "es": "Luz"}'::jsonb),
  ('Main light', '{"uk": "Головне світло", "de": "Hauptlicht", "es": "Luz principal"}'::jsonb),
  ('Navigator', '{"uk": "Навігатор", "de": "Navigator", "es": "Navegador"}'::jsonb),
  ('Office building', '{"uk": "Офісна будівля", "de": "Bürogebäude", "es": "Edificio de oficinas"}'::jsonb),
  ('Overview', '{"uk": "Огляд", "de": "Überblick", "es": "Resumen"}'::jsonb),
  ('Owner''s house', '{"uk": "Будинок власника", "de": "Haus des Besitzers", "es": "Casa del propietario"}'::jsonb),
  ('Plan', '{"uk": "План", "de": "Plan", "es": "Plan"}'::jsonb),
  ('Premises', '{"uk": "Приміщення", "de": "Gebäude", "es": "Instalaciones"}'::jsonb),
  ('Reception', '{"uk": "Рецепція", "de": "Empfang", "es": "Recepción"}'::jsonb),
  ('Resource Monitor', '{"uk": "Монітор ресурсів", "de": "Ressourcenmonitor", "es": "Monitor de recursos"}'::jsonb),
  ('Study', '{"uk": "Кабінет", "de": "Arbeitszimmer", "es": "Despacho"}'::jsonb),
  ('System', '{"uk": "Система", "de": "System", "es": "Sistema"}'::jsonb),
  ('Technical department', '{"uk": "Технічний відділ", "de": "Technische Abteilung", "es": "Departamento técnico"}'::jsonb),
  ('Upper floor', '{"uk": "Другий поверх", "de": "Obergeschoss", "es": "Planta alta"}'::jsonb),
  ('Utility room', '{"uk": "Господарська кімната", "de": "Hauswirtschaftsraum", "es": "Lavadero"}'::jsonb),
  ('Weather', '{"uk": "Погода", "de": "Wetter", "es": "Tiempo"}'::jsonb),
  ('Workshop', '{"uk": "Майстерня", "de": "Werkstatt", "es": "Taller"}'::jsonb),
  ('Workshop hall', '{"uk": "Цех майстерні", "de": "Werkstatthalle", "es": "Nave del taller"}'::jsonb),
  ('logs', '{"uk": "Журнали", "de": "Protokolle", "es": "Registros"}'::jsonb),
  ('nodes', '{"uk": "Вузли", "de": "Knoten", "es": "Nodos"}'::jsonb),
  ('processes', '{"uk": "Процеси", "de": "Prozesse", "es": "Procesos"}'::jsonb)
  ) AS t(title, titles)
 WHERE c.title = t.title AND c.titles = '{}'::jsonb;

-- numbered ones: "Unit 2.01", "Floor 1", "Heater 3", "Children's room 1"
UPDATE dashboard_cards SET titles = jsonb_build_object(
    'uk', regexp_replace(title, '^Unit ', 'Приміщення '),
    'de', regexp_replace(title, '^Unit ', 'Einheit '),
    'es', regexp_replace(title, '^Unit ', 'Local ')), updated_at = now()
 WHERE title ~ '^Unit [0-9.]+$' AND titles = '{}'::jsonb;
UPDATE dashboard_cards SET titles = jsonb_build_object(
    'uk', regexp_replace(title, '^Floor ', 'Поверх '),
    'de', regexp_replace(title, '^Floor ', 'Etage '),
    'es', regexp_replace(title, '^Floor ', 'Planta ')), updated_at = now()
 WHERE title ~ '^Floor [0-9]+$' AND titles = '{}'::jsonb;
UPDATE dashboard_cards SET titles = jsonb_build_object(
    'uk', regexp_replace(title, '^Heater ', 'Обігрівач '),
    'de', regexp_replace(title, '^Heater ', 'Heizkörper '),
    'es', regexp_replace(title, '^Heater ', 'Radiador ')), updated_at = now()
 WHERE title ~ '^Heater [0-9]+$' AND titles = '{}'::jsonb;
UPDATE dashboard_cards SET titles = jsonb_build_object(
    'uk', regexp_replace(title, '^Children''s room ', 'Дитяча '),
    'de', regexp_replace(title, '^Children''s room ', 'Kinderzimmer '),
    'es', regexp_replace(title, '^Children''s room ', 'Habitación infantil ')), updated_at = now()
 WHERE title ~ '^Children''s room [0-9]+$' AND titles = '{}'::jsonb;
