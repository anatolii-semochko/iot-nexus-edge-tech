# The demo's oven PLC (iot AGENTS_TO_DO 2026-12-18, the Modbus plan's stage 4): OpenPLC Runtime v3 - an
# IEC 61131-3 soft PLC - built from its official sources at a pinned commit (the upstream Dockerfile's steps),
# with the oven's Structured Text program compiled in and the runtime starting in RUN. Its Modbus TCP slave (502)
# is reached inside the network only; the web editor (8080, the upstream default login) is not published.
FROM debian:trixie-20251020

ARG OPENPLC_COMMIT=b5d41356dab4aeadca0dd7ca64ba542f870b595d
ADD https://github.com/thiagoralves/OpenPLC_v3/archive/${OPENPLC_COMMIT}.tar.gz /tmp/openplc.tar.gz
RUN mkdir /workdir && tar -xzf /tmp/openplc.tar.gz -C /workdir --strip-components=1 && rm /tmp/openplc.tar.gz

WORKDIR /workdir
RUN mkdir /docker_persistent

# the upstream image's setup (its Dockerfile, the same commit)
RUN ./install.sh docker \
    && touch /docker_persistent/mbconfig.cfg \
    && touch /docker_persistent/persistent.file \
    && mkdir /docker_persistent/st_files \
    && cp /workdir/webserver/openplc.db /docker_persistent/openplc.db \
    && mv /workdir/webserver/openplc.db /workdir/webserver/openplc_default.db \
    && cp /workdir/webserver/dnp3.cfg /docker_persistent/dnp3.cfg \
    && mv /workdir/webserver/dnp3.cfg /workdir/webserver/dnp3_default.cfg \
    && cp -r /workdir/webserver/st_files/ /docker_persistent/st_files/ \
    && mv /workdir/webserver/st_files /workdir/webserver/st_files_default \
    && cp /workdir/webserver/active_program /docker_persistent/active_program \
    && mv /workdir/webserver/active_program /workdir/webserver/active_program_default \
    && ln -s /docker_persistent/mbconfig.cfg /workdir/webserver/mbconfig.cfg \
    && ln -s /docker_persistent/persistent.file /workdir/webserver/persistent.file \
    && ln -s /docker_persistent/openplc.db /workdir/webserver/openplc.db \
    && ln -s /docker_persistent/dnp3.cfg /workdir/webserver/dnp3.cfg \
    && ln -s /docker_persistent/st_files /workdir/webserver/st_files \
    && ln -s /docker_persistent/active_program /workdir/webserver/active_program

# the oven's program: compiled into the runtime, set active, RUN on start
COPY oven_control.st /workdir/webserver/st_files_default/oven_control.st
COPY setup.py start.sh /workdir/nexus/
RUN cp /workdir/webserver/st_files_default/oven_control.st /docker_persistent/st_files/ \
    && /workdir/.venv/bin/python3 /workdir/nexus/setup.py \
    && cp -f /workdir/webserver/active_program_default /docker_persistent/active_program \
    && cp -f /workdir/webserver/openplc_default.db /docker_persistent/openplc.db \
    && cd /workdir/webserver && ./scripts/compile_program.sh oven_control.st

VOLUME /docker_persistent
EXPOSE 502
ENTRYPOINT ["/workdir/nexus/start.sh"]
