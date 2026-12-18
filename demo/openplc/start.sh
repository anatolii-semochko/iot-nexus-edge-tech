#!/bin/bash
# The demo's oven PLC: the program, the settings and the active program always the image's (a kept anonymous
# volume would hold older ones - the runtime's own start script copies only what is missing), then the runtime.
set -e
mkdir -p /docker_persistent/st_files
cp -f /workdir/webserver/openplc_default.db /docker_persistent/openplc.db
cp -f /workdir/webserver/active_program_default /docker_persistent/active_program
cp -f /workdir/webserver/st_files_default/* /docker_persistent/st_files/
exec /workdir/start_openplc.sh
