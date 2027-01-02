#!/bin/bash
# The demo's oven PLC: the program, the settings, the active program and the slave devices (the probe's I/O
# module) always the image's (a kept anonymous
# volume would hold older ones - the runtime's own start script copies only what is missing), then the runtime.
set -e
mkdir -p /docker_persistent/st_files
cp -f /workdir/webserver/openplc_default.db /docker_persistent/openplc.db
cp -f /workdir/webserver/active_program_default /docker_persistent/active_program
# the probe's I/O module by its address - libmodbus takes no host names (PROBE_IO_HOST, waited for while it resolves)
for i in $(seq 1 30); do
  ip=$(getent hosts "${PROBE_IO_HOST:?PROBE_IO_HOST is required}" | awk '{print $1; exit}')
  [ -n "$ip" ] && break
  sleep 2
done
sed "s/@HOST@/${ip:-$PROBE_IO_HOST}/" /workdir/webserver/mbconfig_default.cfg > /docker_persistent/mbconfig.cfg
cp -f /workdir/webserver/st_files_default/* /docker_persistent/st_files/
# The address is the one of this start: the module's container made anew (a deploy) may get another one, and the
# runtime would poll the old for ever. Then the container ends and Docker starts it again with the new address.
/workdir/start_openplc.sh &
runtime=$!
trap 'kill -TERM $(jobs -p) 2>/dev/null; pkill -TERM -f webserver.py || true; exit 0' TERM INT
while kill -0 "$runtime" 2>/dev/null; do
  sleep "${PROBE_IO_CHECK_S:-15}" &
  wait $! || true
  now=$(getent hosts "$PROBE_IO_HOST" | awk '{print $1; exit}' || true)
  if [ -n "$now" ] && [ "$now" != "$ip" ]; then
    echo "the probe's I/O module moved from ${ip:-nowhere} to $now - starting again"
    exit 1
  fi
done
wait "$runtime"
