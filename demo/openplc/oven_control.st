(* The demo's drying oven - its control in a PLC (iot AGENTS_TO_DO 2026-12-18, the Modbus plan's stage 4).
   The plant (the chamber's heat balance) stays in the Nexus Edge simulation, which gives the chamber's probe its
   temperature on the probe's remote analog input module; the PLC polls the module (its slave device - %IW100,
   2026-12-21, iot PLAN_SIMULATION.md stage 4) and keeps the reading in %MW0 for the SCADA level. Nexus Edge
   writes the set point and reads the temperature, the heater and the trip, all over Modbus TCP (OpenPLC's
   slave, unit 1).
   Modbus map (OpenPLC: coil n = %QX(n/8).(n%8), holding n < 1024 = %QWn, holding 1024 + n = %MWn):
   %MW0..3 - holding registers 1024..1027, %QX0.0..1 - coils 0..1, %QW0 - holding 0.
   Temperatures in 0.1 C (INT). *)
PROGRAM oven_control
  VAR
    probe AT %IW100 : INT;    (* the chamber's probe - the remote I/O module's input register 0 *)
    temp AT %MW0 : INT;       (* the chamber's temperature as the PLC uses it - for the SCADA level *)
    setp AT %MW1 : INT;       (* the set point - from Nexus Edge; 0 - the heater off *)
    band AT %MW2 : INT;       (* the band around the set point; 0 - 40 (4 C) *)
    tmax AT %MW3 : INT;       (* the over-temperature trip; 0 - 1000 (100 C) *)
    heater AT %QX0.0 : BOOL;
    trip AT %QX0.1 : BOOL;
    scans AT %QW0 : INT;      (* counts the scans - the PLC is alive while it moves *)
  END_VAR

  temp := probe;
  IF band <= 0 THEN band := 40; END_IF;
  IF tmax <= 0 THEN tmax := 1000; END_IF;
  IF scans >= 30000 THEN scans := 0; ELSE scans := scans + 1; END_IF;

  (* the interlock - the heater can't run over tmax, whatever the set point; released a band below it *)
  IF temp >= tmax THEN
    trip := TRUE;
  ELSIF temp < tmax - band THEN
    trip := FALSE;
  END_IF;

  (* the two-point control: on below set - band / 2, off above set + band / 2, held between *)
  IF trip OR setp <= 0 THEN
    heater := FALSE;
  ELSIF temp < setp - band / 2 THEN
    heater := TRUE;
  ELSIF temp >= setp + band / 2 THEN
    heater := FALSE;
  END_IF;
END_PROGRAM

CONFIGURATION Config0
  RESOURCE Res0 ON PLC
    TASK task0(INTERVAL := T#100ms, PRIORITY := 0);
    PROGRAM instance0 WITH task0 : oven_control;
  END_RESOURCE
END_CONFIGURATION
