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
} satisfies Record<string, FSource>;
