#!/usr/bin/env python3
"""Generates the demo's estate - migrations/025_demo_estate.sql and
extra-res/devices/estate-devices.yaml (iot AGENTS_TO_DO.md 2026-10-23): the
owner's four buildings, each its own heating system and electricity meter -
  - the owner's house (2 floors, private costs): its heat pump and tank, a
    fan coil with a heat meter in each heated room, one meter; the planted
    800 l tank with the main light in the kitchen-living room, the calm
    250 l tank in the study;
  - the office building: floor 1 (the owner's business - one meter for the
    floor, a fan coil in each room; the cichlid 450 l tank at the
    reception), floors 2-3 - six units each let to tenants, each its own
    meter and fan coil (heat meter);
  - the commercial workshop (business): ~1.5x the hangar's heating, one
    meter, its heating's heat meter;
  - the hangar - as it was, its hall heaters renamed "Hall heater 1-4".
The halls' heaters - the Kampmann TOP model. The office building's former
rooms' nodes (fan coils, meters) are renamed into the new rooms - their
history kept. The Dashboard: Heating - a card per system; Premises - a
building -> its floors -> its rooms. Re-run after changing the layout; an
applied migration is never re-run - write the next one for a change. Also migrations/026_demo_cost_accounts.sql - the Energy
Ledger's cost accounts (private, business, tenants) over this layout.

    python3 scripts/gen-estate.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# --- the models -----------------------------------------------------------------------------------
PUMP = dict(model="aroTHERM plus 12 kW", ratedHeatKw=12, ratedCoolKw=10, nominalFlowLpm=34, fanRatedRpm=650)
TANK = dict(model="allSTOR plus 800 l", volumeL=800, tMinC=25, tMaxC=75)
HOUSE_TANK = dict(model="allSTOR plus 500 l", volumeL=500, tMinC=25, tMaxC=75)
OFFICE_COIL = dict(model="FWT-06", ratedKw=9, fanRatedW=45, fanRatedRpm=1300)
HOUSE_COIL = dict(model="FWT-04", ratedKw=5, fanRatedW=35, fanRatedRpm=1300)
HALL_HEATER = dict(model="Kampmann TOP", ratedKw=16, fanRatedW=120, fanRatedRpm=1100)
HALL_HEATER_MODEL = "kampmann-top"  # the fan-coil Library model's key (nodes.model)
# a hall heater's share of its hall (as the hangar's, 024)
HALL = dict(uaKwK=0.35, capacityKwhK=20, gainsKw=0.8)

# --- the buildings --------------------------------------------------------------------------------
# a room: (title, icon, fan coil seed key | None, its meter seed key | None, aquarium card title | None,
#   other cards' component keys); a coil / meter key that exists is renamed into the room
HOUSE_FLOORS = [
    ("Ground floor", [
        ("Kitchen-living room", "cilCouch", "ht-coil17", None, "Planted Aquascape", ["light.control"]),
        ("Study", "cilBriefcase", "ht-coil18", None, "Calm Tank", []),
        ("Guest WC", "cilWc", "ht-coil19", None, None, []),
        ("Hall", "cilDoor", None, None, None, []),
        ("Utility room", "cilStorage", None, None, None, []),
        ("Garage", "cilGarage", None, None, None, []),
    ]),
    ("Upper floor", [
        ("Bedroom", "cilBed", "ht-coil20", None, None, []),
        ("Children's room 1", "cilChild", "ht-coil21", None, None, []),
        ("Children's room 2", "cilChild", "ht-coil22", None, None, []),
        ("Bathroom", "cilShower", "ht-coil23", None, None, []),
    ]),
]
FLOOR1_METER = "pm-lobby"  # the office building's floor 1 - one meter (the former lobby's)
OFFICE_FLOORS = [
    ("Floor 1", [
        ("Reception", "cilPeople", "ht-coil01", None, "Cichlid Tank", []),
        ("Facility staff", "cilSettings", "ht-coil02", None, None, []),
        ("Accounting", "cilCalculator", "ht-coil03", None, None, []),
        ("Technical department", "cilMonitor", "ht-coil04", None, None, []),
    ]),
    ("Floor 2", [
        ("Unit 2.01", "cilRoom", "ht-coil05", "pm-office-room-21", None, []),
        ("Unit 2.02", "cilRoom", "ht-coil06", "pm-office-room-22", None, []),
        ("Unit 2.03", "cilRoom", "ht-coil07", "pm-office-room-23", None, []),
        ("Unit 2.04", "cilRoom", "ht-coil08", "pm-office-room-24", None, []),
        ("Unit 2.05", "cilRoom", "ht-coil09", "pm-office-room-25", None, []),
        ("Unit 2.06", "cilRoom", "ht-coil10", "pm-meeting-room", None, []),
    ]),
    ("Floor 3", [
        ("Unit 3.01", "cilRoom", "ht-coil11", "pm-workshop-office", None, []),
        ("Unit 3.02", "cilRoom", "ht-coil12", "pm-lab", None, []),
        ("Unit 3.03", "cilRoom", "ht-coil13", "pm-break-room", None, []),
        ("Unit 3.04", "cilRoom", "ht-coil14", "pm-unit-3-04", None, []),
        ("Unit 3.05", "cilRoom", "ht-coil15", "pm-unit-3-05", None, []),
        ("Unit 3.06", "cilRoom", "ht-coil16", "pm-unit-3-06", None, []),
    ]),
]
# the meters' shares of the site's consumption profile (the energy field's simulation)
SHARES = {"house": 0.08, "floor1": 0.06, "unit": 0.02, "workshop": 0.30, "hangar-hall": 0.25, "technical-room": 0.04}

# the heating systems: (process name | the existing one's, pumps, tanks, consumers' groups)
#   pumps / tanks: [(seed key, name)]; consumers: [(group key, group name, [(seed key, name, params, room)])]
def room_of(i, base):
    """Each room its own heat loss, capacity and gains (as 016): `base` - (ua, capacity, gains)."""
    ua, cap, gains = base
    return dict(uaKwK=round(ua * (0.8 + (i * 3 % 7) * 0.07), 3), capacityKwhK=round(cap * (0.85 + (i * 2 % 5) * 0.08), 2),
                gainsKw=round(gains * (0.6 + (i * 4 % 5) * 0.2), 2))


def coils(floors, params, base):
    out, i = [], 0
    for f, (floor, rooms) in enumerate(floors):
        items = []
        for title, _icon, coil, *_rest in rooms:
            if coil:
                i += 1
                items.append((coil, title, params, room_of(i, base)))
        if items:
            out.append((f"floor{f + 1}", floor, items))
    return out


SYSTEMS = {
    "house": dict(name="House heating", pumps_group="House plant", tanks_group="Utility room",
                  pumps=[("ht-pump08", "Heat Pump 08")], tanks=[("ht-tank04", "Buffer 4", HOUSE_TANK)],
                  consumers=coils(HOUSE_FLOORS, HOUSE_COIL, (0.07, 2.5, 0.25))),
    "office": dict(name="Office building heating", pumps_group="Office plant", tanks_group="Technical room",
                   pumps=[("ht-pump04", "Heat Pump 04"), ("ht-pump05", "Heat Pump 05"), ("ht-pump06", "Heat Pump 06"),
                          ("ht-pump07", "Heat Pump 07")],
                   tanks=[("ht-tank02", "Buffer 2", TANK), ("ht-tank03", "Buffer 3", TANK)],
                   consumers=coils(OFFICE_FLOORS, OFFICE_COIL, (0.18, 5, 0.6))),
    "workshop": dict(name="Workshop heating", pumps_group="Workshop plant", tanks_group="Technical room",
                     pumps=[(f"ht-pump{n:02d}", f"Heat Pump {n:02d}") for n in range(9, 14)],
                     tanks=[("ht-tank05", "Buffer 5", TANK), ("ht-tank06", "Buffer 6", TANK)],
                     consumers=[("hall", "Workshop hall",
                                 [(f"ht-wshall{i:02d}", f"Workshop heater {i}", HALL_HEATER, HALL) for i in range(1, 7)])]),
}
HANGAR_HEATERS = [(f"ht-hall{i:02d}", f"Hall heater {i}") for i in range(1, 5)]

# --- the devices of each node type (as gen-heating.py) --------------------------------------------
PROFILE = {"temperature": ("NexusEdge-Example-Temperature", "Temperature"), "humidity": ("NexusEdge-Humidity", "Humidity"),
           "flow-rate": ("NexusEdge-FlowRate", "FlowRate"), "thermal-power": ("NexusEdge-ThermalPower", "ThermalPower"),
           "thermal-energy": ("NexusEdge-ThermalEnergy", "ThermalEnergy"), "power": ("NexusEdge-Power", "Power"),
           "energy": ("NexusEdge-Energy", "Energy"), "rotational-speed": ("NexusEdge-RotationalSpeed", "RotationalSpeed"),
           "relay": ("NexusEdge-Relay", "Relay")}
CAPS = {"temperature": '"step": 0.1', "humidity": '"step": 0.1, "min": 0, "max": 100', "flow-rate": '"step": 0.1, "min": 0',
        "thermal-power": '"step": 0.01', "thermal-energy": '"step": 0.001, "min": 0', "power": '"step": 0.001',
        "energy": '"step": 0.001, "min": 0', "rotational-speed": '"step": 1, "min": 0'}
DEVICES = {
    "heat-pump": [("flowTemp", "temperature", 40), ("returnTemp", "temperature", 40), ("outdoorTemp", "temperature", 8),
                  ("flowRate", "flow-rate", 0), ("heatPower", "thermal-power", 0), ("heatEnergy", "thermal-energy", 0),
                  ("power", "power", 0), ("energy", "energy", 0), ("fanSpeed", "rotational-speed", 0), ("relay", "relay", "false")],
    "buffer-tank": [("topTemp", "temperature", 49), ("middleTemp", "temperature", 46), ("bottomTemp", "temperature", 43)],
    "fan-coil": [("temperature", "temperature", 20.5), ("humidity", "humidity", 45), ("valve", "relay", "false"),
                 ("power", "power", 0), ("fanSpeed", "rotational-speed", 0)],
    "power-meter": [("power", "power", 0), ("energy", "energy", 0)],
}
KEBAB = {"flowTemp": "flow-temp", "returnTemp": "return-temp", "outdoorTemp": "outdoor-temp", "flowRate": "flow-rate",
         "heatPower": "heat-power", "heatEnergy": "heat-energy", "power": "power", "energy": "energy", "fanSpeed": "fan-speed",
         "relay": "relay", "topTemp": "top-temp", "middleTemp": "middle-temp", "bottomTemp": "bottom-temp",
         "temperature": "temperature", "humidity": "humidity", "valve": "valve"}

q = lambda s: "'" + s.replace("'", "''") + "'"
node = lambda key: f"(SELECT id FROM nodes WHERE seed_key = '{key}')"
dev = lambda name: f"(SELECT id FROM devices WHERE edgex_device_name = '{name}')"

# every node of the estate: seed key -> (type, name, model key | None)
nodes = {}
for s in SYSTEMS.values():
    for key, name in s["pumps"]:
        nodes[key] = ("heat-pump", name, None)
    for key, name, _ in s["tanks"]:
        nodes[key] = ("buffer-tank", name, None)
    for _, _, items in s["consumers"]:
        for key, name, params, _ in items:
            nodes[key] = ("fan-coil", name, HALL_HEATER_MODEL if params is HALL_HEATER else None)
for key, name in HANGAR_HEATERS:
    nodes[key] = ("fan-coil", name, HALL_HEATER_MODEL)
meters = {"pm-house": "House meter", FLOOR1_METER: "Office floor 1 meter", "pm-workshop": "Workshop meter"}
for _, rooms in OFFICE_FLOORS:
    for title, _icon, _coil, meter, *_rest in rooms:
        if meter:
            meters[meter] = f"{title} meter"
for key, name in meters.items():
    nodes[key] = ("power-meter", name, None)

# the nodes earlier migrations made (their devices listed for EdgeX by their generators)
EXISTING = ({f"ht-pump{n:02d}" for n in range(1, 5)} | {"ht-tank01", "ht-tank02"} | {f"ht-coil{n:02d}" for n in range(1, 10)}
            | {f"ht-hall{n:02d}" for n in range(1, 5)}
            | {"pm-lobby", "pm-meeting-room", "pm-workshop-office", "pm-lab", "pm-break-room", "pm-hangar-hall", "pm-technical-room",
               "pm-office-building", "pm-hangar"} | {f"pm-office-room-{n}" for n in range(21, 26)})
# the devices: a new node's - created (and listed for EdgeX); an existing one's - renamed with it
yaml = ["# The demo's estate devices - generated by scripts/gen-estate.py (do not edit",
        "# by hand): the new heat pumps, tanks, fan coils, hall heaters and meters.",
        "# Virtual: simulated by heating-control / energy-field.", "deviceList:"]
rows = []
for key, (ntype, name, _) in nodes.items():
    for role, t, init in DEVICES[ntype]:
        prof, res = PROFILE[t]
        dname = f"{key}-{KEBAB[role]}"
        if key not in EXISTING:
            yaml += [f'  - name: "{dname}"', f'    profileName: "{prof}"', f'    description: "{name} - {KEBAB[role]}"',
                 f'    labels: [ "{"actuator" if t == "relay" else "sensor"}" ]', "    protocols:", '      backend: { mode: "virtual" }',
                     f'      virtual: {{ "initial.{res}": {init} }}', ""]
        caps = f'{{"edgexResource": "{res}", "readOnly": false}}' if t == "relay" else f'{{"edgexResource": "{res}", "readOnly": true, {CAPS[t]}}}'
        rows.append(f"  ('{t}', {q(f'{name} {KEBAB[role]}')}, '{key}', '{dname}', '{caps}')")


def item(key, group, params, room=None):
    ntype, name, _ = nodes[key]
    devices = ", ".join(f"'{role}', {dev(f'{key}-{KEBAB[role]}')}" for role, _, _ in DEVICES[ntype])
    fields = ", ".join(f"'{k}', {q(v) if isinstance(v, str) else v}" for k, v in params.items())
    extra = f", 'room', jsonb_build_object({', '.join(f'{q(k)}, {v}' for k, v in room.items())})" if room else ""
    return f"jsonb_build_object('nodeId', {node(key)}, 'name', {q(name)}, 'group', '{group}', {fields}{extra}, 'devices', jsonb_build_object({devices}))"


def system_config(s):
    groups = [("plant", s["pumps_group"], "pumps"), ("storage", s["tanks_group"], "tanks")] + [(g, n, "consumers") for g, n, _ in s["consumers"]]
    j = ",\n        "
    groups_sql = ", ".join(f"jsonb_build_object('key', {q(k)}, 'name', {q(n)}, 'block', {q(b)})" for k, n, b in groups)
    return (f"jsonb_build_object(\n      'groups', jsonb_build_array({groups_sql}),\n"
            f"      'heatPumps', jsonb_build_array(\n        {j.join(item(k, 'plant', PUMP) for k, _ in s['pumps'])}),\n"
            f"      'tanks', jsonb_build_array(\n        {j.join(item(k, 'storage', t) for k, _, t in s['tanks'])}),\n"
            f"      'consumers', jsonb_build_array(\n        {j.join(item(k, g, p, r) for g, _, items in s['consumers'] for k, _, p, r in items)}))")


# the energy field's sub-meters: the plain ones (their profile share), then the buildings' (summing them)
units = [m for _, rooms in OFFICE_FLOORS for *_x, m, _a, _e in rooms if m]
plain = ([("pm-house", SHARES["house"], "house_heating"), (FLOOR1_METER, SHARES["floor1"], None)]
         + [(m, SHARES["unit"], None) for m in units]
         + [("pm-workshop", SHARES["workshop"], "workshop_heating"), ("pm-hangar-hall", SHARES["hangar-hall"], None),
            ("pm-technical-room", SHARES["technical-room"], "hangar_heating")])
main = [("pm-office-building", [FLOOR1_METER] + units, "office_heating"), ("pm-hangar", ["pm-hangar-hall", "pm-technical-room"], None)]
meter_name = lambda k: meters.get(k) or {"pm-hangar-hall": "Hangar hall meter", "pm-technical-room": "Technical room meter",
                                         "pm-office-building": "Office building meter", "pm-hangar": "Hangar meter"}[k]
sub_meters = ([f"jsonb_build_object('nodeId', {node(k)}, 'name', {q(meter_name(k))}, 'share', {s}"
               + (f", 'withLoads', jsonb_build_array({loads})" if loads else "") + ")" for k, s, loads in plain]
              + [f"jsonb_build_object('nodeId', {node(k)}, 'name', {q(meter_name(k))}, 'of', jsonb_build_array({', '.join(node(m) for m in of)})"
                 + (f", 'withLoads', jsonb_build_array({loads})" if loads else "") + ")" for k, of, loads in main])

# --- the Dashboard --------------------------------------------------------------------------------
cards = []
def card(parent, pos, title, key, proc, node_key=None, preview="auto"):
    p = f"jsonb_build_object('nodeId', {node(node_key)})" if node_key else "'{}'::jsonb"
    cards.append(f"  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview, params) "
                 f"VALUES ({parent}, {pos}, 'component', {q(title)}, 'blocks', '{key}', {proc}, 'fit-width', '{preview}', {p});")
def folder(var, parent, pos, title, icon):
    cards.append(f"  INSERT INTO dashboard_cards (parent_id, position, type, title, icon, layout) VALUES ({parent}, {pos}, 'folder', {q(title)}, '{icon}', 'blocks') RETURNING id INTO {var};")
def copy(parent, pos, where):
    cards.append(f"  INSERT INTO dashboard_cards (parent_id, position, type, title, layout, component_key, process_id, view, preview) "
                 f"SELECT {parent}, {pos}, 'component', title, layout, component_key, process_id, view, preview FROM kept WHERE {where};")
def rooms_of(parent, floors, heating, start=0, floor_meters=None):
    for f_pos, (floor, rooms) in enumerate(floors, start):
        folder("floor", parent, f_pos, floor, "cilLayers")
        pos = 0
        if (floor_meters or {}).get(floor):
            card("floor", pos, "Electricity", "energyField.meter", "field", floor_meters[floor])
            pos += 1
        for title, icon, coil, meter, aquarium, extras in rooms:
            folder("room", "floor", pos, title, icon)
            pos += 1
            r = 0
            if meter:
                card("room", r, "Electricity", "energyField.meter", "field", meter)
                r += 1
            if coil:
                card("room", r, "Heating", "heatingControl.room", heating, coil)
                r += 1
            if aquarium:
                copy("room", r, f"component_key = 'aquarium.dashboard' AND title = {q(aquarium)}")
                r += 1
            for key in extras:
                copy("room", r, f"component_key = '{key}'")
                r += 1

for pos, (title, proc) in enumerate([("House", "house_heating"), ("Office building", "office_heating"),
                                     ("Workshop", "workshop_heating"), ("Hangar", "hangar_heating")]):
    card("heating_folder", pos, title, "heatingControl.scene", proc, preview="summary")
# the owner's house
folder("building", "premises", 0, "Owner's house", "cilHome")
card("building", 0, "Electricity", "energyField.meter", "field", "pm-house")
card("building", 1, "Heating", "heatingControl.scene", "house_heating", preview="summary")
rooms_of("building", HOUSE_FLOORS, "house_heating", 2)
# the office building
folder("building", "premises", 1, "Office building", "cilBuilding")
card("building", 0, "Electricity", "energyField.meter", "field", "pm-office-building")
card("building", 1, "Heating", "heatingControl.scene", "office_heating", preview="summary")
rooms_of("building", OFFICE_FLOORS, "office_heating", 2, {"Floor 1": FLOOR1_METER})
# the workshop: its meter, its heating (its heat meter), the hall's heaters
folder("building", "premises", 2, "Workshop", "cilIndustry")
card("building", 0, "Electricity", "energyField.meter", "field", "pm-workshop")
card("building", 1, "Heating", "heatingControl.scene", "workshop_heating", preview="summary")
folder("room", "building", 2, "Workshop hall", "cilRoom")
for pos, (key, *_r) in enumerate(SYSTEMS["workshop"]["consumers"][0][2]):
    card("room", pos, f"Heater {pos + 1}", "heatingControl.room", "workshop_heating", key)
# the hangar (as 024)
folder("building", "premises", 3, "Hangar", "cilFactory")
card("building", 0, "Electricity", "energyField.meter", "field", "pm-hangar")
card("building", 1, "Heating", "heatingControl.scene", "hangar_heating", preview="summary")
folder("room", "building", 2, "Hangar hall", "cilRoom")
for pos, (key, _) in enumerate(HANGAR_HEATERS):
    card("room", pos, f"Heater {pos + 1}", "heatingControl.room", "hangar_heating", key)

new_process = lambda var, s: (
    f"  INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, heartbeat_control, config)\n"
    f"  SELECT {q(s['name'])}, group_id, type, kind, actions, NULL, NULL, heartbeat_control, base || {system_config(s)}\n"
    f"  FROM processes WHERE id = hangar_heating\n  RETURNING id INTO {var};")

sep = ",\n"
hangar_consumers = ", ".join(f"'{k}', {q(n)}" for k, n in HANGAR_HEATERS)
sql = f"""-- The demo's estate (iot AGENTS_TO_DO.md 2026-10-23): generated by
-- scripts/gen-estate.py - do not edit by hand. The owner's four buildings,
-- each its own heating system and electricity meter: the owner's house
-- (private - "House heating", one meter, the planted and the calm tank),
-- the office building (floor 1 - the business, one meter; floors 2-3 - 12
-- units let, each its meter and fan coil; the cichlid tank at the
-- reception), the commercial workshop ("Workshop heating" ~1.5x the
-- hangar's, one meter) and the hangar (its heaters "Hall heater 1-4"). The
-- halls' heaters - Kampmann TOP. The office building's former rooms' nodes
-- renamed into the new rooms (their history kept). The Dashboard: Heating
-- - a card per system; Premises - a building -> its floors -> its rooms.
-- Only once (while there is no "House heating").
BEGIN;

-- the nodes: the new ones created, the existing ones renamed into their rooms
INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated, model)
VALUES
{sep.join(f"  ('{t}', {q(n)}, '{k}', 'modbus-tcp', '{{}}'::jsonb, true, {q(m) if m else 'NULL'})" for k, (t, n, m) in nodes.items())}
ON CONFLICT (seed_key) DO UPDATE SET name = EXCLUDED.name, model = COALESCE(EXCLUDED.model, nodes.model), updated_at = now();

-- the devices: the new nodes' created; the renamed nodes' renamed with them (by their EdgeX names)
INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{sep.join(rows)}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO UPDATE SET name = EXCLUDED.name;

DO $$
DECLARE
  hangar_heating int := (SELECT id FROM processes WHERE kind = 'heating-control' AND name = 'Hangar heating' ORDER BY id LIMIT 1);
  office_heating int := (SELECT id FROM processes WHERE kind = 'heating-control' AND name = 'Office building heating' ORDER BY id LIMIT 1);
  house_heating int; workshop_heating int;
  field int := (SELECT id FROM processes WHERE kind = 'energy-field' ORDER BY id LIMIT 1);
  ledger int := (SELECT id FROM processes WHERE kind = 'energy-ledger' ORDER BY id LIMIT 1);
  base jsonb;
  heating_folder int; premises int; building int; floor int; room int;
BEGIN
  IF hangar_heating IS NULL OR office_heating IS NULL
     OR EXISTS (SELECT 1 FROM processes WHERE kind = 'heating-control' AND name = 'House heating') THEN
    RETURN;
  END IF;
  -- a system's settings but its units (the weather, the grid, the ledger, the mode, the simulation)
  base := (SELECT config - 'groups' - 'heatPumps' - 'tanks' - 'consumers' FROM processes WHERE id = hangar_heating);

  -- the systems: the house's and the workshop's new, the office building's grown
{new_process("house_heating", SYSTEMS["house"])}
{new_process("workshop_heating", SYSTEMS["workshop"])}
  UPDATE processes SET config = base || {system_config(SYSTEMS["office"])}
  WHERE id = office_heating;

  -- the hangar's heaters: renamed, Kampmann TOP
  UPDATE processes SET config = jsonb_set(config, '{{consumers}}', (
      SELECT jsonb_agg(c || jsonb_build_object('model', {q(HALL_HEATER["model"])},
               'name', COALESCE(jsonb_build_object({hangar_consumers})->>(SELECT seed_key FROM nodes WHERE id = (c->>'nodeId')::int), c->>'name'))
             ORDER BY i)
      FROM jsonb_array_elements(config->'consumers') WITH ORDINALITY AS e (c, i)))
  WHERE id = hangar_heating;

  -- the links: the ledger and the field count all four systems; the meters
  UPDATE processes SET config = config || jsonb_build_object('heatingProcessIds', jsonb_build_array(house_heating, office_heating, workshop_heating, hangar_heating))
  WHERE id = ledger;
  UPDATE processes SET config = jsonb_set(config || jsonb_build_object('loadProcessIds', jsonb_build_array(house_heating, office_heating, workshop_heating, hangar_heating)),
      '{{consumer,subMeters}}', jsonb_build_array(
        {f"{sep}        ".join(sub_meters)}))
  WHERE id = field;

  -- the Dashboard
  heating_folder := (SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND type = 'folder' AND title = 'Heating' LIMIT 1);
  premises := (SELECT id FROM dashboard_cards WHERE parent_id IS NULL AND type = 'folder' AND title = 'Premises' LIMIT 1);
  CREATE TEMP TABLE kept ON COMMIT DROP AS
    SELECT DISTINCT ON (component_key, title) title, layout, component_key, process_id, view, preview
    FROM dashboard_cards WHERE component_key IN ('aquarium.dashboard', 'light.control') AND params = '{{}}'::jsonb
    ORDER BY component_key, title, id;
  DELETE FROM dashboard_cards WHERE parent_id = heating_folder;
  DELETE FROM dashboard_cards WHERE parent_id = premises AND type = 'folder' AND title IN ('Office building', 'Hangar');
  UPDATE dashboard_cards SET position = 4 WHERE parent_id = premises AND title = 'Field';
{chr(10).join(cards)}
END $$;

COMMIT;
"""
(ROOT / "migrations" / "025_demo_estate.sql").write_text(sql)
# --- 026: the Ledger's cost accounts (who the energy is for) ---------------------------------------
# private - the house (its meter carries its plant); business - the office building's floor 1 (its
# meter, its rooms' heat), the workshop and the hangar (their meters carry their plants); tenant -
# each unit (its meter, its fan coil's heat); the office plant's electricity - shared by its heat meters
def account(key, name, kind, meters_=(), heat=()):
    m = f"jsonb_build_array({', '.join(node(k) for k in meters_)})"
    h = ", ".join(f"jsonb_build_object('processId', {proc}, 'nodeIds', jsonb_build_array({', '.join(node(k) for k in keys)}))"
                  for proc, keys in heat)
    return f"jsonb_build_object('key', {q(key)}, 'name', {q(name)}, 'kind', '{kind}', 'meters', {m}, 'heat', jsonb_build_array({h}))"

floor1 = OFFICE_FLOORS[0][1]
accounts = ([account("house", "Owner's house", "private", ["pm-house"]),
             account("office-floor-1", "Office building - floor 1", "business", [FLOOR1_METER],
                     [("office_heating", [c for _t, _i, c, *_r in floor1 if c])]),
             account("workshop", "Workshop", "business", ["pm-workshop"]),
             account("hangar", "Hangar", "business", ["pm-hangar"])]
            + [account(f"unit-{title.split()[-1]}", title, "tenant", [meter], [("office_heating", [coil])])
               for _, rooms in OFFICE_FLOORS[1:] for title, _icon, coil, meter, *_r in rooms])
sql026 = f"""-- The demo's cost accounts (iot AGENTS_TO_DO.md 2026-10-23): generated by
-- scripts/gen-estate.py - do not edit by hand. The Energy Ledger's
-- accounts - who the energy is for: private (the owner's house), business
-- (the office building's floor 1 - its meter and its rooms' heat, the
-- workshop, the hangar - their meters carry their heating plants), tenant
-- (each let unit - its meter and its fan coil's heat: what to re-bill).
-- Only while the ledger has none.
BEGIN;

DO $$
DECLARE
  office_heating int := (SELECT id FROM processes WHERE kind = 'heating-control' AND name = 'Office building heating' ORDER BY id LIMIT 1);
BEGIN
  UPDATE processes SET config = config || jsonb_build_object('accounts', jsonb_build_array(
      {f"{sep}      ".join(accounts)}))
  WHERE kind = 'energy-ledger' AND NOT config ? 'accounts';
END $$;

COMMIT;
"""
(ROOT / "migrations" / "026_demo_cost_accounts.sql").write_text(sql026)

(ROOT / "extra-res" / "devices" / "estate-devices.yaml").write_text("\n".join(yaml).rstrip() + "\n")
print(f"{len(nodes)} nodes, {len(rows)} devices, {len(sub_meters)} meters, {len(cards)} card statements, {len(accounts)} accounts")
