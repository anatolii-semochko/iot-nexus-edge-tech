-- The energy's and the heating's places are made up too (the user, 2027-01-01; the aquariums' - 117): the equipment stood
-- on the map among real houses by Kassel, and the weather named the city. The site is now in Schilda - the town of an old
-- German book, whose people carried sunlight into their town hall in sacks; on the map it is an empty forest. The
-- tenants' companies are from old books as well. The weather's coordinates stay: the forecast is the real one of central
-- Germany, which the whole demo's past was made with.
BEGIN;

UPDATE nodes SET latitude = latitude + 0.4608, longitude = longitude + 0.0815
WHERE latitude BETWEEN 51.28 AND 51.30 AND longitude BETWEEN 9.52 AND 9.56;

UPDATE processes SET config = jsonb_set(config, '{forecast,place}', '"Schilda"')
WHERE kind = 'weather-control' AND config->'forecast'->>'place' = 'Kassel';

-- where a unit stands - only where nobody has written it
UPDATE nodes n SET location = v.location
FROM (VALUES
  ('^Field \d ', 'Schilda, Windmill Meadow'),
  ('^Small Wind ', 'Schilda, Windmill Meadow'),
  ('^(Workshop|CNC|Band saw|Air compressor|Process chiller|Anodize|Degrease|Rinse|Etch|Dye|Seal|Line hoist|Drying oven|QC |Wastewater|DI water|Sulphuric|Caustic|Metal shop)', 'Schilda, Forge Lane 4 - Hephaestus Works'),
  ('^(House meter|Kitchen-living room|Study|Guest WC|Bedroom|Children|Bathroom)', 'Schilda, Mill Hill 7'),
  ('^(Hangar|Hall heater)', 'Schilda, Balloon Field 2'),
  ('^(Battery|Grid meter|Site consumption|Technical room meter)', 'Schilda, Sunsack Lane 1'),
  ('^(Office|Reception|Facility staff|Accounting|Technical department)', 'Schilda, Town Hall Square 1'),
  ('^Unit 2\.01', 'Schilda, Town Hall Square 1 - Phileas Fogg Travel'),
  ('^Unit 2\.02', 'Schilda, Town Hall Square 1 - Pickwick & Friends'),
  ('^Unit 2\.03', 'Schilda, Town Hall Square 1 - Robinson & Friday'),
  ('^Unit 2\.04', 'Schilda, Town Hall Square 1 - Argonaut Shipping'),
  ('^Unit 2\.05', 'Schilda, Town Hall Square 1 - Hatter & March Hare'),
  ('^Unit 2\.06', 'Schilda, Town Hall Square 1 - Scheherazade Press'),
  ('^Unit 3\.01', 'Schilda, Town Hall Square 1 - Geppetto Woodwork'),
  ('^Unit 3\.02', 'Schilda, Town Hall Square 1 - Ahab Marine'),
  ('^Unit 3\.03', 'Schilda, Town Hall Square 1 - Figaro Salon'),
  ('^Unit 3\.04', 'Schilda, Town Hall Square 1 - Gulliver Maps'),
  ('^Unit 3\.05', 'Schilda, Town Hall Square 1 - Passepartout Services'),
  ('^Unit 3\.06', 'Schilda, Town Hall Square 1 - Aladdin Lamps')
) AS v(pattern, location)
WHERE n.name ~ v.pattern AND COALESCE(n.location, '') = '';

COMMIT;
