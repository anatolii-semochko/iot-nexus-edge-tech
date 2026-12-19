// The links the Architectures section's texts rest on (the same in every language).
import type { FSource } from "../factory/types";
import { SOURCES as P } from "../protocols/sources";

export const SOURCES = {
  isa95: P.isa95,
  sparkplug: P.sparkplugSpec,
  opcuaPart1: P.opcuaPart1,
  openplc: P.openplc,
  ciaCanopen: P.ciaCanopen,
  modbusTcp: P.modbusTcp,
  iec62443: { title: "ISA - ISA/IEC 62443 Series of Standards (security of industrial automation and control systems)", url: "https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards" },
  nist80082: { title: "NIST SP 800-82 Rev. 3 - Guide to Operational Technology (OT) Security", url: "https://csrc.nist.gov/pubs/sp/800/82/r3/final" },
  opcuaPart2: { title: "OPC UA Part 2 - Security Model (OPC 10000-2)", url: "https://reference.opcfoundation.org/Core/Part2/v105/docs/" },
  mosquittoConf: { title: "Eclipse Mosquitto - mosquitto.conf (listeners, authentication, TLS)", url: "https://mosquitto.org/man/mosquitto-conf-5.html" },
  dockerFirewall: { title: "Docker - Packet filtering and firewalls (published ports and the host's firewall)", url: "https://docs.docker.com/engine/network/packet-filtering-firewalls/" },
  wireguard: { title: "WireGuard - a VPN tunnel", url: "https://www.wireguard.com/" },
  uns: { title: "HiveMQ - Unified Namespace (UNS) essentials", url: "https://www.hivemq.com/mqtt/unified-namespace-uns-essentials-iiot-industry-40/" },
  mcp: { title: "Model Context Protocol - the specification and the clients", url: "https://modelcontextprotocol.io/" },
  mqtt5: P.mqtt5,
  opcuaPart3: P.opcuaPart3,
  ollama: { title: "Ollama - language models run locally", url: "https://ollama.com/" },
} satisfies Record<string, FSource>;
