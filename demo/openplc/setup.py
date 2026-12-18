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
for key, value in (("Modbus_port", "502"), ("Dnp3_port", "disabled"), ("Enip_port", "disabled"), ("snap7", "false"), ("Start_run_mode", "true")):
    c.execute("UPDATE Settings SET Value = ? WHERE Key = ?", (value, key))
c.commit()
c.close()
with open("/workdir/webserver/active_program_default", "w") as f:
    f.write(PROGRAM + "\n")
