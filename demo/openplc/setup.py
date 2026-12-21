"""Sets the OpenPLC runtime's defaults for the demo's oven PLC (at build time): the oven program as the active
one, RUN on start, the Modbus slave on 502, the other protocols off. Writes the *_default files the image's
start script copies to /docker_persistent (start.sh forces them over a kept volume)."""
import sqlite3
import time

DB = "/workdir/webserver/openplc_default.db"
PROGRAM = "oven_control.st"

c = sqlite3.connect(DB)
c.execute("DELETE FROM Programs WHERE File = ?", (PROGRAM,))
c.execute(
    "INSERT INTO Programs (Name, Description, File, Date_upload) VALUES (?, ?, ?, ?)",
    ("Drying oven", "The demo's drying oven: two-point control and the over-temperature trip", PROGRAM, int(time.time())),
)
# the chamber's probe on a remote analog input module (the device emulator's oven-io line): OpenPLC polls it as
# its first slave device - its input register 0 becomes %IW100 (iot PLAN_SIMULATION.md stage 4)
c.execute("DELETE FROM Slave_dev")
PROBE = ("Oven probe", "TCP", 1, None, 0, "None", 8, 1, "device-emulator", 5022, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0)
c.execute(
    "INSERT INTO Slave_dev (dev_name, dev_type, slave_id, com_port, baud_rate, parity, data_bits, stop_bits, ip_address, "
    "ip_port, di_start, di_size, coil_start, coil_size, ir_start, ir_size, hr_read_start, hr_read_size, hr_write_start, "
    "hr_write_size, pause) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    PROBE,
)
for key, value in (("Modbus_port", "502"), ("Dnp3_port", "disabled"), ("Enip_port", "disabled"), ("snap7", "false"), ("Start_run_mode", "true")):
    c.execute("UPDATE Settings SET Value = ? WHERE Key = ?", (value, key))
c.commit()
c.close()
with open("/workdir/webserver/active_program_default", "w") as f:
    f.write(PROGRAM + "\n")

# the runtime's slave devices' file - what its web UI writes from Slave_dev (webserver.py generate_mbconfig), so the
# polling runs from the first start; start.sh puts it in place with the module's host resolved (the runtime's
# Modbus master - libmodbus - takes an IP address only; @HOST@ is replaced)
_, typ, slave, _, baud, parity, bits, stop, ip, port, di_s, di_n, co_s, co_n, ir_s, ir_n, hr_s, hr_n, hw_s, hw_n, pause = PROBE
dev = {
    "name": PROBE[0], "slave_id": slave, "protocol": "TCP", "address": "@HOST@", "IP_Port": port, "RTU_Baud_Rate": baud,
    "RTU_Parity": parity, "RTU_Data_Bits": bits, "RTU_Stop_Bits": stop, "RTU_TX_Pause": pause,
    "Discrete_Inputs_Start": di_s, "Discrete_Inputs_Size": di_n, "Coils_Start": co_s, "Coils_Size": co_n,
    "Input_Registers_Start": ir_s, "Input_Registers_Size": ir_n, "Holding_Registers_Read_Start": hr_s,
    "Holding_Registers_Read_Size": hr_n, "Holding_Registers_Start": hw_s, "Holding_Registers_Size": hw_n,
}
cfg = 'Num_Devices = "1"\nPolling_Period = "100"\nTimeout = "1000"\n# ------------\n#   DEVICE 0\n# ------------\n'
cfg += "".join(f'device0.{k} = "{v}"\n' for k, v in dev.items())
with open("/workdir/webserver/mbconfig_default.cfg", "w") as f:
    f.write(cfg)
