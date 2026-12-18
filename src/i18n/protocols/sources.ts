// The links the Buses and protocols section's texts rest on (the same in every language).
import type { FSource } from "../factory/types";

export const SOURCES = {
  modbusSpecs: { title: "Modbus Organization - the specifications", url: "https://www.modbus.org/modbus-specifications" },
  modbusApp: { title: "MODBUS Application Protocol Specification V1.1b3", url: "https://www.modbus.org/file/secure/modbusprotocolspecification.pdf" },
  modbusSerial: { title: "MODBUS over Serial Line - Specification and Implementation Guide V1.02", url: "https://www.modbus.org/file/secure/modbusoverserial.pdf" },
  modbusTcp: { title: "MODBUS Messaging on TCP/IP Implementation Guide V1.0b", url: "https://www.modbus.org/file/secure/messagingimplementationguide.pdf" },
  tiRs485: { title: "Texas Instruments - The RS-485 Design Guide (SLLA272)", url: "https://www.ti.com/lit/an/slla272d/slla272d.pdf" },
  modbusLib: { title: "simonvetter/modbus - the Go library Nexus Edge's transport uses", url: "https://github.com/simonvetter/modbus" },
  cia: { title: "CAN in Automation (CiA) - CAN and CANopen", url: "https://www.can-cia.org/can-knowledge/" },
  nmea: { title: "NMEA - NMEA 2000", url: "https://www.nmea.org/nmea-2000.html" },
  mqtt: { title: "MQTT.org", url: "https://mqtt.org/" },
  sparkplug: { title: "Eclipse Sparkplug", url: "https://sparkplug.eclipse.org/" },
  opcua: { title: "OPC Foundation - OPC UA", url: "https://opcfoundation.org/about/opc-technologies/opc-ua/" },
  mqtt5: { title: "OASIS - MQTT Version 5.0 (OASIS Standard, 7 March 2019)", url: "https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html" },
  mqtt311: { title: "OASIS - MQTT Version 3.1.1 (OASIS Standard, 29 October 2014; ISO/IEC 20922)", url: "https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html" },
  ianaPorts: { title: "IANA - Service Name and Transport Protocol Port Number Registry (mqtt 1883, secure-mqtt 8883, opcua-tcp 4840)", url: "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml" },
  sparkplugSpec: { title: "Eclipse Sparkplug - the specification (topics, operational behavior, payloads)", url: "https://github.com/eclipse-sparkplug/sparkplug/tree/master/specification/src/main/asciidoc/chapters" },
  tahuProto: { title: "Eclipse Tahu - sparkplug_b.proto (the payload)", url: "https://github.com/eclipse/tahu/blob/master/sparkplug_b/sparkplug_b.proto" },
  opcuaPart1: { title: "OPC UA Part 1 - Overview and Concepts (OPC 10000-1)", url: "https://reference.opcfoundation.org/Core/Part1/v105/docs/" },
  opcuaPart3: { title: "OPC UA Part 3 - Address Space Model (OPC 10000-3)", url: "https://reference.opcfoundation.org/Core/Part3/v105/docs/" },
  opcuaPart4: { title: "OPC UA Part 4 - Services (OPC 10000-4)", url: "https://reference.opcfoundation.org/Core/Part4/v105/docs/" },
  opcuaPart6: { title: "OPC UA Part 6 - Mappings (OPC 10000-6)", url: "https://reference.opcfoundation.org/Core/Part6/v105/docs/" },
  gopcua: { title: "gopcua/opcua - the Go library of Nexus Edge's OPC UA server", url: "https://github.com/gopcua/opcua" },
  isa95: { title: "ISA - ISA-95 Series of Standards: Enterprise-Control System Integration (IEC 62264)", url: "https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard" },
  openplc: { title: "OpenPLC Runtime v3 - the demo oven's soft PLC (IEC 61131-3)", url: "https://github.com/thiagoralves/OpenPLC_v3" },
} satisfies Record<string, FSource>;
