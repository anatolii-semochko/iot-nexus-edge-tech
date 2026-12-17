import type { ProtocolsContent } from "./types";
import { SOURCES } from "./sources";

export const en: ProtocolsContent = {
  hub: {
    title: "Buses and protocols",
    description:
      "How equipment talks to Nexus Edge: the physical buses (RS-485, CAN, Ethernet) and the protocols over them - Modbus, CAN, MQTT - what works today and what comes next.",
    eyebrow: "Buses and protocols",
    slogan: "The wire, the language, and what Nexus Edge speaks.",
    lead: "A meter, an inverter or a controller is useful only once the system can talk to it. Talking takes two things: a physical link - a pair of wires, a cable, a radio - and a protocol, the language spoken over it. This section explains both, with what Nexus Edge does today and what is planned. Every claim is marked: live, possible or planned.",
    status: { live: "Live", possible: "Possible", planned: "Planned" },
    layers: {
      eyebrow: "Two layers",
      title: "The bus is the road, the protocol is the language",
      lead: "The two are often named together - \"Modbus RTU over RS-485\" - but they are separate choices, and a fault is found faster when you know which layer it is in.",
      items: [
        { name: "Physical layer", text: "RS-485 (one twisted pair, up to a kilometre, dozens of devices), CAN (a twisted pair with arbitration - cars, machines, yachts), Ethernet, radio. Wrong wiring, a missing terminator or noise live here." },
        { name: "Protocol", text: "Modbus, CANopen, NMEA 2000, MQTT, OPC UA - who asks, who answers, how a value is addressed and encoded. A wrong address, word order or scale lives here." },
        { name: "In Nexus Edge", text: "Each protocol is a transport of the device service behind one interface: a device names its transport and its place on it, and everything above - processes, history, the AI - sees the same model whatever the bus." },
      ],
    },
    list: {
      eyebrow: "What Nexus Edge speaks",
      title: "Today and next",
      lead: "To the equipment (Nexus Edge asks) and, next, from outside (a SCADA or a PLC asks Nexus Edge).",
      more: "Read more",
      items: [
        { name: "Modbus RTU / TCP", status: "live", text: "Meters, inverters, drives and controllers - Nexus Edge as a client over RS-485 and Ethernet. The demo's grid meter runs on it.", to: "/protocols/modbus/" },
        { name: "CAN (Nexus Edge nodes)", status: "live", text: "The platform's own nodes (STM32) on a CAN bus - light drivers, the control board, sensors." },
        { name: "MQTT", status: "live", text: "Network nodes over Wi-Fi or Ethernet - a camera, a weather station - through the platform's device broker." },
        { name: "Modbus TCP server", status: "planned", text: "Nexus Edge as a device for someone else's SCADA or PLC: its values and commands as registers." },
        { name: "MQTT Sparkplug B, OPC UA", status: "planned", text: "The site's model published to a Unified Namespace or a SCADA - and read from PLCs." },
        { name: "CANopen, NMEA 2000", status: "planned", text: "Nexus Edge as a standard node on a machine's or a yacht's CAN bus." },
        { name: "BACnet, KNX, M-Bus", status: "possible", text: "Buildings and heat meters - a transport of the same kind as Modbus." },
      ],
    },
    sourcesTitle: "Sources",
    sources: [SOURCES.modbusSpecs, SOURCES.tiRs485, SOURCES.cia, SOURCES.nmea, SOURCES.mqtt, SOURCES.sparkplug, SOURCES.opcua],
  },
  modbus: {
    title: "Modbus RTU and TCP",
    description:
      "Modbus explained for practice: the four data tables, the RTU and TCP frames, RS-485 wiring with terminators and biasing, the usual mistakes - and how Nexus Edge reads Modbus devices.",
    eyebrow: "Buses and protocols / Modbus",
    h1: "Modbus: one question, one answer",
    lead: "Modbus is the most widespread language of industrial equipment: energy meters, solar inverters, drives, heat pumps, controllers. It was published by Modicon in 1979 and is kept today by the Modbus Organization. Its idea is simple: a client asks, a server answers. Its details - addresses, word order, wiring - are where projects lose days.",
    back: "Buses and protocols",
    status: { live: "Live", possible: "Possible", planned: "Planned" },
    sections: [
      {
        id: "model",
        eyebrow: "Data model",
        title: "Four tables, read and written by function codes",
        paragraphs: [
          "A Modbus device shows its data as four tables. A meter's power, a setpoint or a relay's state is a place in one of them, and the maker's register map says which.",
          "The protocol counts addresses from 0. Documentation often writes \"40001\" for the first holding register - a reference number, not the address sent. Mixing the two is the classic off-by-one.",
        ],
        points: [
          "Coils - 1 bit, read and write (a relay, an enable). Functions 01 read, 05 / 15 write.",
          "Discrete inputs - 1 bit, read only (a contact). Function 02.",
          "Input registers - 16 bits, read only (a measurement). Function 04.",
          "Holding registers - 16 bits, read and write (settings, and often measurements too). Functions 03 read, 06 / 16 write.",
          "A register is big-endian. A 32-bit value (a float, an energy counter) takes two registers, and which comes first is not in the specification: makers differ, so the register map must say.",
        ],
      },
      {
        id: "frames",
        eyebrow: "Frames",
        title: "RTU on a serial line, TCP on Ethernet",
        paragraphs: [
          "The request and the answer carry the same core - the function code and its data (at most 253 bytes). RTU adds the device's address and a CRC and separates frames by silence; TCP adds a 7-byte header and leaves error checking to TCP itself. The registered port is 502.",
          "When a device can't do what was asked, it answers with the function code plus 0x80 and an exception code: 01 illegal function, 02 illegal data address, 03 illegal data value, 04 server device failure, 06 busy. An exception means the link works and the request is wrong; a timeout means nothing came back at all.",
        ],
        figure: "frames",
        alt: "Two frames: Modbus RTU - address, function, data and CRC between silences of 3.5 characters, at most 256 bytes; Modbus TCP - a 7-byte MBAP header, function and data, at most 260 bytes",
      },
      {
        id: "rs485",
        eyebrow: "RS-485 wiring",
        title: "One pair, one line, two ends terminated",
        paragraphs: [
          "Modbus RTU usually runs on RS-485: a twisted pair carries the signal as a difference of voltages, which is why it survives noise and distance. The rules that make it work are few, and almost every field fault breaks one of them.",
        ],
        points: [
          "A line, not a star: the pair runs from device to device; branches stay short.",
          "A terminator at each end of the line - the Modbus serial specification gives 150 ohm, or 120 ohm in series with 1 nF where the line is biased.",
          "Biasing (line polarization) at one point only, usually the master: a pair of 450-650 ohm resistors that hold the idle line in a known state.",
          "A common reference - the 0 V wire - between all devices.",
          "Up to 32 devices without a repeater, addresses 1-247 (0 - a broadcast write); up to 1000 m at 9600 bit/s with AWG26 or thicker.",
          "The same speed, parity and stop bits everywhere. The specification asks for 9600 and 19200 bit/s, even parity by default, and two stop bits without parity - many devices ship with 8N1, so check each one.",
          "One request at a time: the line is half-duplex, the next device is asked only after the previous one answered or timed out.",
        ],
        figure: "bus",
        alt: "An RS-485 line: the master on the left with the bias resistors, three devices along one twisted pair with a common ground, a terminator at each end",
      },
      {
        id: "mistakes",
        eyebrow: "In practice",
        title: "Where Modbus projects lose time",
        paragraphs: [
          "Most failures are not in the protocol but in the agreement about it: the register map and the settings of the line.",
        ],
        points: [
          "Values that look random - the word order of a 32-bit value is swapped.",
          "The neighbour register is read - reference numbers taken for addresses (off by one).",
          "The right number, the wrong size - a scale: a register in 0.1 kWh, or an inverter's own scale-factor register (SunSpec).",
          "Timeouts on every device - the speed, the parity or the stop bits differ, or A and B are swapped.",
          "Timeouts on some devices, errors that come and go - a missing terminator, a star wiring, no common ground.",
          "Exception 02 - the address is not in this model's map, or the table is wrong (input instead of holding).",
        ],
      },
    ],
    frames: {
      rtu: "Modbus RTU",
      tcp: "Modbus TCP",
      address: "Address",
      fn: "Function",
      data: "Data",
      crc: "CRC",
      mbap: "MBAP header",
      silence: "silence 3.5 chars",
      bytes: "bytes",
      max: "max",
    },
    bus: {
      master: "Master (Nexus Edge)",
      device: "Device",
      terminator: "Terminator",
      bias: "Bias",
      pair: "Twisted pair A / B",
      ground: "Common 0 V",
    },
    nexus: {
      eyebrow: "In Nexus Edge",
      title: "Modbus as one more road into the same model",
      lead: "Modbus is a transport of the device service, next to CAN and MQTT. A Modbus meter becomes devices of the same kinds as any other - power, energy, voltage - with the same history, alarms and AI.",
      items: [
        { status: "live", text: "Client over TCP and RTU (RS-485): the four tables, 16- to 64-bit integers and floats, either word order, scale and offset, SunSpec scale factors." },
        { status: "live", text: "A value's place is part of the device: one shared device kind, many meters with their own register maps (the Library keeps them per node type, with sources)." },
        { status: "live", text: "One connection per link, one request at a time; a lost link is retried on a fresh connection, a device's exception is not." },
        { status: "live", text: "Every link's traffic on the Communication page: requests, answers, timeouts, exceptions, the devices on it." },
        { status: "live", text: "The demo's grid meter runs over real Modbus TCP against a simulator: the simulation writes the meter's registers, Nexus Edge reads them back." },
        { status: "planned", text: "A Modbus TCP server: Nexus Edge as a device for a SCADA or a PLC - its values and commands as registers, under the same rights and interlocks as a person." },
      ],
      links: [
        { label: "The Communication page in the guide", to: "/docs/platform/devices/communication/" },
        { label: "All buses and protocols", to: "/protocols/" },
      ],
    },
    sourcesTitle: "Sources",
    sources: [SOURCES.modbusSpecs, SOURCES.modbusApp, SOURCES.modbusSerial, SOURCES.modbusTcp, SOURCES.tiRs485, SOURCES.modbusLib],
  },
};
