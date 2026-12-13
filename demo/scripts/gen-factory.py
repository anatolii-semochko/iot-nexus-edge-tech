#!/usr/bin/env python3
"""Generates the demo's metal shop seed (iot AGENTS_TO_DO.md 2026-11-18): its anodizing line (step 3,
migrations/062_demo_factory_line.sql), its drying oven (step 4, 063_demo_factory_oven.sql), QC and packing (step 5,
064_demo_factory_qc.sql), the utilities (step 6, 065_demo_factory_utilities.sql),
the blanks and the CNC (step 7, 066_demo_factory_machining.sql), the summary
(step 8, 067_demo_factory_summary.sql), the chemistry and wastewater (070_demo_factory_chem.sql) and
extra-res/devices/factory-devices.yaml. Eight baths (nexus-edge Library
node type process-bath), the hoist (hoist), the anodize bath's rectifier (rectifier), their devices and the
anodizing-line process "Anodizing line" in the group "Factory". Re-run after changing the layout; an applied
migration is never re-run - write the next one for a change.

    python3 scripts/gen-factory.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# the baths in the line's order: (name, role, volume l, set point C or None, band K, heater kW, cooler kW, start C)
BATHS = [
    ("Degrease", "degrease", 1500, 60, 2, 12, 0, 58),
    ("Rinse 1", "rinse", 1500, None, 2, 0, 0, 20),
    ("Etch", "etch", 1500, 55, 2, 12, 0, 54),
    ("Rinse 2", "rinse", 1500, None, 2, 0, 0, 20),
    ("Anodize", "anodize", 3000, 20, 1, 0, 60, 20),
    ("Rinse 3", "rinse", 1500, None, 2, 0, 0, 20),
    ("Dye", "dye", 1200, 55, 2, 9, 0, 55),
    ("Seal", "seal", 1500, 97, 2, 18, 0, 96),
]
# the recipe: (the bath's index, minutes)
RECIPE = [(0, 5), (1, 1), (2, 3), (3, 1), (4, 45), (5, 1), (6, 10), (7, 30)]
LINE = dict(pitchMm=900, speedMmS=250, liftS=20, dripS=15, loadEveryMin=48, barAreaDm2=1900, partsPerBar=40, densityAdm2=1.5, ambientC=18)

PROFILE = {"temperature": ("NexusEdge-Example-Temperature", "Temperature"), "level": ("NexusEdge-Level", "Level"),
           "heater": ("NexusEdge-Example-Heater", "Heater"), "cooler": ("NexusEdge-Example-Cooler", "Cooler"),
           "position": ("NexusEdge-Position", "Position"), "relay": ("NexusEdge-Relay", "Relay"),
           "voltage": ("NexusEdge-Voltage", "Voltage"), "current": ("NexusEdge-Current", "Current"),
           "power": ("NexusEdge-Power", "Power"), "thickness": ("NexusEdge-Thickness", "Thickness"),
           "pressure": ("NexusEdge-Pressure", "Pressure"), "ph": ("NexusEdge-Ph", "PH"),
           "flow-rate": ("NexusEdge-FlowRate", "FlowRate"), "conductivity": ("NexusEdge-Conductivity", "Conductivity"),
           "rotational-speed": ("NexusEdge-RotationalSpeed", "RotationalSpeed"),
           "energy": ("NexusEdge-Energy", "Energy")}
CAPS = {"temperature": '"step": 0.1', "level": '"step": 0.1, "min": 0, "max": 100', "position": '"step": 1, "min": 0',
        "voltage": '"step": 0.01, "min": 0', "current": '"step": 0.1, "min": 0',
        "power": '"step": 0.01, "min": 0', "thickness": '"step": 0.1, "min": 0',
        "pressure": '"step": 0.01, "min": 0', "ph": '"step": 0.01, "min": 0, "max": 14', "flow-rate": '"step": 0.1, "min": 0',
        "conductivity": '"step": 0.01, "min": 0', "rotational-speed": '"step": 1, "min": 0',
        "energy": '"step": 0.001, "min": 0'}
ACTUATORS = {"heater", "cooler", "relay"}

nodes = []  # (seed_key, type, name)
devices = []  # (seed_key of the node, role, device type, initial, the device's name suffix)
for i, (name, role, vol, setc, tol, hkw, ckw, start) in enumerate(BATHS, 1):
    key = f"fs-bath{i:02d}"
    nodes.append((key, "process-bath", name))
    devices += [(key, "temperature", "temperature", start, "temperature"), (key, "level", "level", 92, "level")]
    if hkw:
        devices.append((key, "heater", "heater", "false", "heater"))
    if ckw:
        devices.append((key, "cooler", "cooler", "false", "cooler"))
nodes += [("fs-hoist", "hoist", "Line hoist"), ("fs-rectifier", "rectifier", "Anodize rectifier")]
devices += [("fs-hoist", "position", "position", 0, "position"), ("fs-hoist", "lift", "relay", "false", "lift"),
            ("fs-rectifier", "voltage", "voltage", 0, "voltage"), ("fs-rectifier", "current", "current", 0, "current"),
            ("fs-rectifier", "output", "relay", "false", "output")]

# the drying oven (step 4) - its own migration (063), the line's (062) already applied
LINE_NODES = len(nodes)
LINE_DEVICES = len(devices)
nodes.append(("fs-oven", "drying-oven", "Drying oven"))
devices += [("fs-oven", "temperature", "temperature", 82, "temperature"), ("fs-oven", "heater", "heater", "false", "heater"),
            ("fs-oven", "power", "power", 0, "power")]
# QC and packing (step 5) - its own migration (064)
OVEN_DEVICES = len(devices)
nodes.append(("fs-qc-gauge", "coating-gauge", "QC coating gauge"))
devices.append(("fs-qc-gauge", "thickness", "thickness", 0, "thickness"))
# the utilities (step 6) - their own migration (065)
QC_NODES, QC_DEVICES = len(nodes), len(devices)
nodes += [("fs-compressor", "air-compressor", "Air compressor"), ("fs-chiller", "process-chiller", "Process chiller"),
          ("fs-wastewater", "wastewater-treatment", "Wastewater treatment"), ("fs-di", "di-water", "DI water")]
devices += [("fs-compressor", "pressure", "pressure", 7, "pressure"), ("fs-compressor", "power", "power", 0, "power"),
            ("fs-compressor", "relay", "relay", "false", "relay"),
            ("fs-chiller", "supply", "temperature", 9, "supply"), ("fs-chiller", "return", "temperature", 9, "return"),
            ("fs-chiller", "power", "power", 0, "power"), ("fs-chiller", "relay", "relay", "false", "relay"),
            ("fs-wastewater", "ph", "ph", 7.2, "ph"), ("fs-wastewater", "flow", "flow-rate", 0, "flow"),
            ("fs-wastewater", "naoh", "relay", "false", "naoh"), ("fs-wastewater", "acid", "relay", "false", "acid"),
            ("fs-di", "conductivity", "conductivity", 1.5, "conductivity"), ("fs-di", "regeneration", "relay", "false", "regeneration")]
# the blanks and the CNC (step 7) - their own migration (066)
UTIL_NODES, UTIL_DEVICES = len(nodes), len(devices)
nodes += [("fs-saw", "band-saw", "Band saw"), ("fs-cnc1", "cnc-machine", "CNC 1"), ("fs-cnc2", "cnc-machine", "CNC 2")]
devices += [("fs-saw", "power", "power", 0, "power"), ("fs-saw", "speed", "rotational-speed", 0, "speed"), ("fs-saw", "relay", "relay", "false", "relay")]
for k in ("fs-cnc1", "fs-cnc2"):
    devices += [(k, "power", "power", 0, "power"), (k, "speed", "rotational-speed", 0, "speed"), (k, "cycle", "relay", "false", "cycle")]
# the chemistry and wastewater (2026-11-19) - their own migration (070; 072 narrows the bands, slows the pumps -
# hand-written, 070 stays as applied): the concentrates' tanks (key, name, start %,
# the dosed bath, volume l, target g/l, band g/l, the concentrate's g/l, pump l/min, drag-out l) and the wastewater
# treatment's new devices (its node - 065's; its pH, flow and dosing pumps - 065's too)
MACH_NODES, MACH_DEVICES = len(nodes), len(devices)
CHEM = [("acid", "Sulphuric acid", 64, "Anodize", 3000, 180, 10, 1760, 1.5, 3),
        ("caustic", "Caustic soda", 41, "Etch", 1500, 50, 5, 760, 1.0, 2),
        ("degreaser", "Degreaser", 78, "Degrease", 1500, 50, 5, 1000, 1.0, 2),
        ("dye", "Dye concentrate", 22, "Dye", 1200, 5, 0.5, 100, 0.5, 1.5),
        ("seal", "Sealing additive", 55, "Seal", 1500, 8, 1, 200, 0.5, 2)]
for key, name, pct, *_ in CHEM:
    nodes.append((f"fs-tank-{key}", "chemical-tank", f"{name} tank"))
    devices += [(f"fs-tank-{key}", "level", "level", pct, "level"), (f"fs-tank-{key}", "pump", "relay", "false", "pump")]
devices += [("fs-wastewater", "level", "level", 30, "level"), ("fs-wastewater", "sludge", "level", 10, "sludge"),
            ("fs-wastewater", "pump", "relay", "false", "pump"), ("fs-wastewater", "press", "relay", "false", "press")]
# the shop's energy (2026-11-20) - its own migration (073): the shop's meter (a sub-meter of the site's Energy Field,
# its loads the metal-shop process's electricity), its Energy Ledger account, the line's baths by the price
CHEM_NODES, CHEM_DEVICES = len(nodes), len(devices)
nodes.append(("pm-metal-shop", "power-meter", "Metal shop meter"))
devices += [("pm-metal-shop", "power", "power", 0, "power"), ("pm-metal-shop", "energy", "energy", 0, "energy")]
MATERIALS = [("6061-40", "6061 bar Ø40", 38, 20, 60), ("6061-60", "6061 bar Ø60", 22, 15, 48), ("6082-60x10", "6082 flat 60 x 10", 96, 40, 120),
             ("7075-30", "7075 bar Ø30", 9, 12, 36)]
JOBS = [("A-12", "Housing A-12", "6061-60", 85, 40, 380, 25), ("K-7", "Bracket K-7", "6082-60x10", 120, 120, 130, 15),
        ("P-3", "Cover P-3", "6061-40", 30, 60, 240, 20), ("S-4", "Spacer S-4", "7075-30", 25, 80, 95, 10)]

names = {k: n for k, _, n in nodes}
yaml = ["# The demo's metal shop devices - generated by scripts/gen-factory.py (do not edit by hand). Virtual: no",
        "# Modbus transport yet; simulated, driven by the anodizing-line process.", "deviceList:"]
rows = []
for key, role, t, init, suffix in devices:
    prof, res = PROFILE[t]
    dname = f"{key}-{suffix}"
    yaml += [f'  - name: "{dname}"', f'    profileName: "{prof}"', f'    description: "{names[key]} - {suffix}"',
             f'    labels: [ "{"actuator" if t in ACTUATORS else "sensor"}" ]', "    protocols:", '      backend: { mode: "virtual" }',
             f'      virtual: {{ "initial.{res}": {init} }}', ""]
    caps = f'{{"edgexResource": "{res}", "readOnly": false}}' if t in ACTUATORS else f'{{"edgexResource": "{res}", "readOnly": true, {CAPS[t]}}}'
    rows.append(f"  ('{t}', '{names[key]} {suffix}', '{key}', '{dname}', '{caps}')")


def dev(key, suffix):
    return f"(SELECT id FROM devices WHERE edgex_device_name = '{key}-{suffix}')"


def node(key):
    return f"(SELECT id FROM nodes WHERE seed_key = '{key}')"


def bath_json(i, b):
    name, role, vol, setc, tol, hkw, ckw, _ = b
    key = f"fs-bath{i:02d}"
    ds = [f"'temperature', {dev(key, 'temperature')}", f"'level', {dev(key, 'level')}"]
    if hkw:
        ds.append(f"'heater', {dev(key, 'heater')}")
    if ckw:
        ds.append(f"'cooler', {dev(key, 'cooler')}")
    sp = "NULL::numeric" if setc is None else setc
    return (f"jsonb_build_object('nodeId', {node(key)}, 'name', '{name}', 'role', '{role}', 'volumeL', {vol}, 'setpointC', {sp}, "
            f"'tolC', {tol}, 'heaterKw', {hkw}, 'coolerKw', {ckw}, 'devices', jsonb_build_object({', '.join(ds)}))")


sep = ",\n      "
sql = f"""-- The demo's metal shop - its anodizing line (iot AGENTS_TO_DO.md 2026-11-18, step 3): generated by
-- scripts/gen-factory.py - do not edit by hand. {LINE_NODES} nodes (nexus-edge Library node types process-bath, hoist,
-- rectifier), their devices (extra-res/devices/factory-devices.yaml) and the anodizing-line process "Anodizing line"
-- in the group "Factory". Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES
{(","+chr(10)).join(f"  ('{t}', '{nm}', '{k}', 'modbus-tcp', '{{}}'::jsonb, true)" for k, t, nm in nodes[:LINE_NODES])}
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[:LINE_DEVICES])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO process_groups (name) VALUES ('Factory') ON CONFLICT (name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Anodizing line', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'anodizing-line', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'line', jsonb_build_object({", ".join(f"'{k}', {v}" for k, v in LINE.items())}),
    'baths', jsonb_build_array(
      {sep.join(bath_json(i, b) for i, b in enumerate(BATHS, 1))}),
    'recipe', jsonb_build_array({", ".join(f"jsonb_build_object('bath', {b}, 'minutes', {m})" for b, m in RECIPE)}),
    'hoist', jsonb_build_object('nodeId', {node('fs-hoist')}, 'devices', jsonb_build_object('position', {dev('fs-hoist', 'position')}, 'lift', {dev('fs-hoist', 'lift')})),
    'rectifier', jsonb_build_object('nodeId', {node('fs-rectifier')}, 'rampS', 120, 'devices', jsonb_build_object('voltage', {dev('fs-rectifier', 'voltage')}, 'current', {dev('fs-rectifier', 'current')}, 'output', {dev('fs-rectifier', 'output')})),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'anodizing-line');

COMMIT;
"""
(ROOT / "migrations" / "062_demo_factory_line.sql").write_text(sql)
oven = f"""-- The demo's metal shop - its drying oven (iot AGENTS_TO_DO.md 2026-11-18, step 4): generated by
-- scripts/gen-factory.py - do not edit by hand. The oven (nexus-edge Library node type drying-oven), its
-- devices (extra-res/devices/factory-devices.yaml) and the drying-oven process "Drying oven" in the group
-- "Factory", fed by the anodizing line. Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES ('drying-oven', 'Drying oven', 'fs-oven', 'modbus-tcp', '{{}}'::jsonb, true)
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[LINE_DEVICES:OVEN_DEVICES])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Drying oven', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'drying-oven', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'lineProcessId', (SELECT id FROM processes WHERE kind = 'anodizing-line' ORDER BY id LIMIT 1),
    'oven', jsonb_build_object('nodeId', {node('fs-oven')}, 'setpointC', 82, 'tolC', 4, 'heaterKw', 18, 'dryMin', 20, 'capacity', 2,
      'devices', jsonb_build_object('temperature', {dev('fs-oven', 'temperature')}, 'heater', {dev('fs-oven', 'heater')}, 'power', {dev('fs-oven', 'power')})),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'drying-oven');

COMMIT;
"""
(ROOT / "migrations" / "063_demo_factory_oven.sql").write_text(oven)
qc = f"""-- The demo's metal shop - QC and packing (iot AGENTS_TO_DO.md 2026-11-18, step 5): generated by
-- scripts/gen-factory.py - do not edit by hand. The coating gauge (nexus-edge Library node type coating-gauge),
-- its device (extra-res/devices/factory-devices.yaml) and the quality-control process "QC and packing" in the
-- group "Factory", fed by the drying oven and the anodizing line. Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES ('coating-gauge', 'QC coating gauge', 'fs-qc-gauge', 'modbus-tcp', '{{}}'::jsonb, true)
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[OVEN_DEVICES:QC_DEVICES])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'QC and packing', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'quality-control', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'ovenProcessId', (SELECT id FROM processes WHERE kind = 'drying-oven' ORDER BY id LIMIT 1),
    'lineProcessId', (SELECT id FROM processes WHERE kind = 'anodizing-line' ORDER BY id LIMIT 1),
    'qc', jsonb_build_object('minUm', 17, 'targetUm', 20, 'points', 5, 'inspectMin', 6, 'partsPerBar', 40, 'perPallet', 160),
    'gauge', jsonb_build_object('nodeId', {node('fs-qc-gauge')}, 'devices', jsonb_build_object('thickness', {dev('fs-qc-gauge', 'thickness')})),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'quality-control');

COMMIT;
"""
(ROOT / "migrations" / "064_demo_factory_qc.sql").write_text(qc)


def devs(key, suffixes):
    return ", ".join(f"'{x}', {dev(key, x)}" for x in suffixes)


util = f"""-- The demo's metal shop - its utilities (iot AGENTS_TO_DO.md 2026-11-19, step 6): generated by
-- scripts/gen-factory.py - do not edit by hand. The compressor, the chiller, the wastewater treatment, the DI
-- water (nexus-edge Library node types air-compressor, process-chiller, wastewater-treatment, di-water), their
-- devices (extra-res/devices/factory-devices.yaml) and the shop-utilities process "Utilities" in the group
-- "Factory", fed by the anodizing line. Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES
{(","+chr(10)).join(f"  ('{t}', '{nm}', '{k}', 'modbus-tcp', '{{}}'::jsonb, true)" for k, t, nm in nodes[QC_NODES:UTIL_NODES])}
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[QC_DEVICES:UTIL_DEVICES])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Utilities', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'shop-utilities', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'lineProcessId', (SELECT id FROM processes WHERE kind = 'anodizing-line' ORDER BY id LIMIT 1),
    'shift', jsonb_build_object('fromH', 6, 'toH', 22, 'days', jsonb_build_array(1, 2, 3, 4, 5)),
    'compressor', jsonb_build_object('nodeId', {node('fs-compressor')}, 'devices', jsonb_build_object({devs('fs-compressor', ['pressure', 'power', 'relay'])})),
    'chiller', jsonb_build_object('nodeId', {node('fs-chiller')}, 'devices', jsonb_build_object({devs('fs-chiller', ['supply', 'return', 'power', 'relay'])})),
    'wastewater', jsonb_build_object('nodeId', {node('fs-wastewater')}, 'devices', jsonb_build_object({devs('fs-wastewater', ['ph', 'flow', 'naoh', 'acid'])})),
    'di', jsonb_build_object('nodeId', {node('fs-di')}, 'devices', jsonb_build_object({devs('fs-di', ['conductivity', 'regeneration'])})),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'shop-utilities');

COMMIT;
"""
# 065 was applied with the pH resource's old name "Ph" (the core's profile is "PH" since 2026-11-19 - the
# aquarium's devices had it first); it stays as applied (a changed migration is never re-run) - 069 renames it
util = util.replace('"edgexResource": "PH"', '"edgexResource": "Ph"')
(ROOT / "migrations" / "065_demo_factory_utilities.sql").write_text(util)

mats = ", ".join(f"jsonb_build_object('key', '{k}', 'name', '{n}', 'stockM', {m}, 'minM', {mn}, 'lotM', {lot})" for k, n, m, mn, lot in MATERIALS)
jobs = ", ".join(f"jsonb_build_object('program', '{p}', 'part', '{pt}', 'material', '{mt}', 'blankMm', {b}, 'qty', {q}, 'cycleS', {c}, 'setupMin', {su})"
                 for p, pt, mt, b, q, c, su in JOBS)
machines = ", ".join(f"jsonb_build_object('name', '{nm}', 'nodeId', {node(k)}, 'startJob', {i}, 'devices', jsonb_build_object({devs(k, ['power', 'speed', 'cycle'])}))"
                     for i, (k, nm) in enumerate((("fs-cnc1", "CNC 1"), ("fs-cnc2", "CNC 2"))))
mach = f"""-- The demo's metal shop - its blanks and CNC machining (iot AGENTS_TO_DO.md 2026-11-19, step 7): generated by
-- scripts/gen-factory.py - do not edit by hand. The band saw and two CNC machining centres (nexus-edge Library node
-- types band-saw, cnc-machine), their devices (extra-res/devices/factory-devices.yaml) and the machining process
-- "Machining" in the group "Factory" (its quality from QC). Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES
{(","+chr(10)).join(f"  ('{t}', '{nm}', '{k}', 'modbus-tcp', '{{}}'::jsonb, true)" for k, t, nm in nodes[UTIL_NODES:MACH_NODES])}
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[UTIL_DEVICES:MACH_DEVICES])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Machining', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'machining', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'qcProcessId', (SELECT id FROM processes WHERE kind = 'quality-control' ORDER BY id LIMIT 1),
    'shift', jsonb_build_object('fromH', 6, 'toH', 22, 'days', jsonb_build_array(1, 2, 3, 4, 5)),
    'materials', jsonb_build_array({mats}),
    'jobs', jsonb_build_array({jobs}),
    'machines', jsonb_build_array({machines}),
    'saw', jsonb_build_object('nodeId', {node('fs-saw')}, 'devices', jsonb_build_object({devs('fs-saw', ['power', 'speed', 'relay'])})),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'machining');

COMMIT;
"""
(ROOT / "migrations" / "066_demo_factory_machining.sql").write_text(mach)

summary = """-- The demo's metal shop - its summary (iot AGENTS_TO_DO.md 2026-11-19, step 8): generated by
-- scripts/gen-factory.py - do not edit by hand. The metal-shop process "Metal shop" in the group "Factory": the
-- shop's electricity (its processes, the chiller counted once), today's kWh and EUR at the grid's price, the bars
-- in work. Idempotent.
BEGIN;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Metal shop', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'metal-shop', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'gridProcessId', (SELECT id FROM processes WHERE kind = 'energy-grid' ORDER BY id LIMIT 1),
    'machiningProcessId', (SELECT id FROM processes WHERE kind = 'machining' ORDER BY id LIMIT 1),
    'lineProcessId', (SELECT id FROM processes WHERE kind = 'anodizing-line' ORDER BY id LIMIT 1),
    'ovenProcessId', (SELECT id FROM processes WHERE kind = 'drying-oven' ORDER BY id LIMIT 1),
    'qcProcessId', (SELECT id FROM processes WHERE kind = 'quality-control' ORDER BY id LIMIT 1),
    'utilitiesProcessId', (SELECT id FROM processes WHERE kind = 'shop-utilities' ORDER BY id LIMIT 1),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'metal-shop');

COMMIT;
"""
(ROOT / "migrations" / "067_demo_factory_summary.sql").write_text(summary)

tanks = ", ".join(f"jsonb_build_object('key', '{k}', 'name', '{n}', 'capacityL', 1000, 'reorderPct', 25, 'criticalPct', 10, 'lotL', 800, "
                  f"'startPct', {pct}, 'nodeId', {node(f'fs-tank-{k}')}, 'devices', jsonb_build_object({devs(f'fs-tank-{k}', ['level'])}))"
                  for k, n, pct, *_ in CHEM)
dosing = ", ".join(f"jsonb_build_object('bath', '{b}', 'tank', '{k}', 'volumeL', {v}, 'targetGl', {tg}, 'bandGl', {bd}, 'concentrateGl', {cg}, "
                   f"'pumpLMin', {pl}, 'dragOutL', {dr}, 'nodeId', {node(f'fs-tank-{k}')}, 'devices', jsonb_build_object({devs(f'fs-tank-{k}', ['pump'])}))"
                   for k, _, _, b, v, tg, bd, cg, pl, dr in CHEM)
chem = f"""-- The demo's metal shop - its chemistry and wastewater (iot AGENTS_TO_DO.md 2026-11-19, the "Chemistry and
-- wastewater" zone): generated by scripts/gen-factory.py - do not edit by hand. The concentrates' tanks (nexus-edge
-- Library node type chemical-tank - the level, the dosing pump), the wastewater treatment's new devices (the
-- collection tank's level, the settler's sludge, the transfer pump, the filter press), the chem-wastewater process
-- "Chemistry and wastewater" in the group "Factory" (the wastewater moved out of the utilities' config). Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES
{(","+chr(10)).join(f"  ('{t}', '{nm}', '{k}', 'modbus-tcp', '{{}}'::jsonb, true)" for k, t, nm in nodes[MACH_NODES:CHEM_NODES])}
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[MACH_DEVICES:CHEM_DEVICES])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

INSERT INTO processes (name, group_id, type, kind, actions, device_id, node_id, config)
SELECT 'Chemistry and wastewater', (SELECT id FROM process_groups WHERE name = 'Factory'), 'permanent', 'chem-wastewater', ARRAY[]::text[], NULL, NULL,
  jsonb_build_object(
    'timeZone', 'Europe/Berlin',
    'lineProcessId', (SELECT id FROM processes WHERE kind = 'anodizing-line' ORDER BY id LIMIT 1),
    'shift', jsonb_build_object('fromH', 6, 'toH', 22, 'days', jsonb_build_array(1, 2, 3, 4, 5)),
    'tanks', jsonb_build_array({tanks}),
    'dosing', jsonb_build_array({dosing}),
    'wastewater', jsonb_build_object('nodeId', {node('fs-wastewater')}, 'devices', jsonb_build_object({devs('fs-wastewater', ['level', 'ph', 'flow', 'sludge', 'pump', 'naoh', 'acid', 'press'])})),
    'simulation', jsonb_build_object('intervalSeconds', 10))
WHERE NOT EXISTS (SELECT 1 FROM processes WHERE kind = 'chem-wastewater');

-- the wastewater is the chem-wastewater process's now
UPDATE processes SET config = config - 'wastewater' WHERE kind = 'shop-utilities' AND config ? 'wastewater';

COMMIT;
"""
(ROOT / "migrations" / "070_demo_factory_chem.sql").write_text(chem)

energy = f"""-- The demo's metal shop - its energy (iot AGENTS_TO_DO.md 2026-11-20, the factory's stage 5): generated by
-- scripts/gen-factory.py - do not edit by hand. The shop's meter (a power-meter node, its power and energy), the
-- metal-shop process's electricity a load of the site's Energy Field (`loadProcessIds`, the meter a sub-meter
-- with it), the shop's Energy Ledger account (business), the Ledger's peak limit raised for the shop (170 -> 280
-- kW), the anodizing line's baths heated by the price (the Energy Field's price rank). Idempotent.
BEGIN;

INSERT INTO nodes (type, name, seed_key, bus_type, bus_config, simulated)
VALUES
{(","+chr(10)).join(f"  ('{t}', '{nm}', '{k}', 'modbus-tcp', '{{}}'::jsonb, true)" for k, t, nm in nodes[CHEM_NODES:])}
ON CONFLICT (seed_key) DO NOTHING;

INSERT INTO devices (type, name, node_id, backend, edgex_device_name, capabilities)
SELECT d.type, d.name, (SELECT id FROM nodes WHERE seed_key = d.node_key), 'virtual', d.edgex, d.caps::jsonb
FROM (VALUES
{(","+chr(10)).join(rows[CHEM_DEVICES:])}
) AS d (type, name, node_key, edgex, caps)
ON CONFLICT (edgex_device_name) DO NOTHING;

-- the site's Energy Field: the shop's electricity a load, its meter a sub-meter carrying it
UPDATE processes p
   SET config = jsonb_set(jsonb_set(p.config, '{{loadProcessIds}}', coalesce(p.config->'loadProcessIds', '[]'::jsonb) || to_jsonb(s.id)),
         '{{consumer,subMeters}}', coalesce(p.config#>'{{consumer,subMeters}}', '[]'::jsonb) || jsonb_build_array(jsonb_build_object(
           'nodeId', {node('pm-metal-shop')}, 'name', 'Metal shop meter', 'share', 0, 'withLoads', jsonb_build_array(s.id)))),
       updated_at = now()
  FROM (SELECT id FROM processes WHERE kind = 'metal-shop' ORDER BY id LIMIT 1) s
 WHERE p.kind = 'energy-field' AND NOT coalesce(p.config->'loadProcessIds', '[]'::jsonb) @> to_jsonb(s.id);

-- the Energy Ledger: the shop's account, the peak limit with the shop
UPDATE processes
   SET config = jsonb_set(jsonb_set(config, '{{accounts}}', coalesce(config->'accounts', '[]'::jsonb) || jsonb_build_array(jsonb_build_object(
         'key', 'metal-shop', 'kind', 'business', 'name', 'Metal shop', 'heat', '[]'::jsonb, 'meters', jsonb_build_array({node('pm-metal-shop')})))),
         '{{strategy,peakLimitKw}}', '280'::jsonb),
       updated_at = now()
 WHERE kind = 'energy-ledger' AND NOT coalesce(config->'accounts', '[]'::jsonb) @> '[{{"key": "metal-shop"}}]'::jsonb;

-- the line's baths by the price (the site's Energy Field - its price rank)
UPDATE processes
   SET config = config || jsonb_build_object('price', jsonb_build_object(
         'energyProcessId', (SELECT id FROM processes WHERE kind = 'energy-field' ORDER BY id LIMIT 1), 'cheapRank', 0.3, 'dearRank', 0.7)),
       updated_at = now()
 WHERE kind = 'anodizing-line' AND NOT config ? 'price';

COMMIT;
"""
(ROOT / "migrations" / "073_demo_factory_energy.sql").write_text(energy)
(ROOT / "extra-res" / "devices" / "factory-devices.yaml").write_text("\n".join(yaml).rstrip() + "\n")
print(f"{len(nodes)} nodes, {len(rows)} devices")
