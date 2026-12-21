-- The rooms' electricity meters on one RS-485 line (2026-12-21, iot PLAN_SIMULATION.md stage 2): their 24 devices
-- become physical devices of the Modbus transport - RTU behind a serial device server (rtuovertcp), unit id per
-- room, the device emulator's premises-meters line (extra-res/devices/premises-meter-rs485-devices.yaml, new EdgeX
-- names "-rs485"). The nodes stay simulated - the energy field's values reach the meters over the emulator's
-- channel and Nexus Edge reads them over the line. The line gets its bus record. Idempotent.
BEGIN;

UPDATE devices d
   SET backend = 'physical',
       edgex_device_name = d.edgex_device_name || '-rs485',
       edgex_device_name_simulated = NULL
  FROM nodes n
 WHERE n.id = d.node_id AND n.type = 'power-meter'
   AND n.seed_key IN ('pm-lobby', 'pm-office-room-21', 'pm-office-room-22', 'pm-office-room-23', 'pm-office-room-24',
                      'pm-office-room-25', 'pm-meeting-room', 'pm-workshop-office', 'pm-lab', 'pm-break-room',
                      'pm-hangar-hall', 'pm-technical-room')
   AND d.edgex_device_name NOT LIKE '%-rs485';

UPDATE nodes SET bus_type = 'modbus-rtu'
 WHERE type = 'power-meter'
   AND seed_key IN ('pm-lobby', 'pm-office-room-21', 'pm-office-room-22', 'pm-office-room-23', 'pm-office-room-24',
                    'pm-office-room-25', 'pm-meeting-room', 'pm-workshop-office', 'pm-lab', 'pm-break-room',
                    'pm-hangar-hall', 'pm-technical-room');

INSERT INTO buses (name, transport, link, description, settings) VALUES
  ('Rooms'' meters (RS-485)', 'modbus', 'rtuovertcp://device-emulator:5021',
   'The rooms'' electricity meters (Janitza UMG 96-PA, unit id per room) on one RS-485 line behind a serial device '
   'server; emulated by the device emulator.',
   '{"timeoutMs": 500, "retries": 1, "emulator": "http://device-emulator:8090/lines/premises-meters"}')
ON CONFLICT (transport, link) DO NOTHING;

COMMIT;
