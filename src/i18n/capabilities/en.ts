import type { CapabilitiesContent } from "./types";

export const en: CapabilitiesContent = {
  title: "Capabilities",
  description:
    "What Rasbora can do: any bus and any equipment, from a few-euro node to industrial machines, control that works without the internet, safety rules nothing can bypass, and an open core that grows by packages.",
  eyebrow: "Capabilities",
  slogan: "From a relay to a production line. From a sensor to the AI. One control system.",
  lead: "One platform for physical devices of any kind - simple or complex, cheap or industrial, new or old. Every claim below is marked: what runs today, what the architecture already allows, what is planned.",
  status: { live: "Implemented", possible: "Possible", planned: "Planned" },
  universal: {
    eyebrow: "Any bus, any equipment",
    title: "No limits by bus or vendor",
    lead: "Working with any bus was a requirement from the first commit. The answer is an abstract gateway layer: today it is EdgeX Foundry; if it ever stops fitting a bus, the layer is adapted or replaced - the rest of the system doesn't notice.",
    items: [
      { status: "live", text: "CAN with STM32 nodes - the bus of the aquarium project; our own device-service and firmware.", to: "/protocols/can/" },
      { status: "live", text: "MQTT with ESP32 network nodes - wired or wireless, on the same model.", to: "/protocols/mqtt/" },
      { status: "live", text: "Modbus RTU / TCP over RS-485 and Ethernet - meters, inverters, controllers; the demo's grid meter runs on it.", to: "/protocols/modbus/" },
      { status: "live", text: "Seen from outside: a Modbus TCP server, a Sparkplug B edge node and an OPC UA server - for a SCADA, an MES or a Unified Namespace, with the same rights and interlocks as a person.", to: "/architectures/supervised/" },
      { status: "possible", text: "BACnet, SNMP, GPIO, REST - a new transport in the device-service or a ready EdgeX service.", to: "/protocols/" },
      { status: "live", text: "No vendor lock-in: a device is described by a package - its model, logic, interface, documentation and AI tools.", to: "/your-equipment/" },
      { status: "live", text: "Every device is real or simulated - a digital twin, switched live: a site runs before its hardware arrives.", to: "/platform/#model" },
      { status: "live", text: "From one aquarium to an energy site with solar fields, wind turbines and batteries - both in the live demo.", to: "/architectures/#sizes" },
    ],
    alt: "An old press, a compressor, an aquarium and a solar inverter wired by cables of different colours, a heat pump and beehives on Wi-Fi - all into one Rasbora cabinet",
  },
  scale: {
    alt: "A small wooden top with an aquarium, a Raspberry Pi and a node board, next to a factory floor with a cabinet, a CNC machine and a compressor - one Rasbora mark over both",
    eyebrow: "Price and scale",
    title: "Cheap where it can be, industrial where it must be",
    lead: "The same core runs a small site and a complex one. What changes is the hardware around it, not the system.",
    small: {
      tag: "A simple project",
      title: "Hundreds of euros, not thousands",
      points: [
        "STM32 and ESP32 nodes - a few euros each, our own firmware.",
        "A Raspberry Pi class computer as the server.",
        "A sensor, a relay or a pump needs no controller of its own - the node serves it.",
        "No licence fees: the core is open source.",
      ],
    },
    big: {
      tag: "An industrial site",
      title: "The same core, more muscle",
      points: [
        "A server or an industrial PC - no change in the architecture.",
        "Industrial equipment through its own interfaces: Modbus, dry contacts, 4-20 mA through a node.",
        "Many processes and hundreds of devices on one bus and one history.",
        "Roles and rights for a whole team.",
      ],
    },
  },
  reliability: {
    eyebrow: "Reliability and safety",
    title: "Runs on site, unattended",
    lead: "A control system is judged on the day something goes wrong.",
    items: [
      { status: "live", text: "Works without the internet: control loops, schedules and safety rules run on site; the cloud and the AI are helpers, not a dependency.", to: "/architectures/standalone/#internet" },
      { status: "live", text: "A forbidden state is rejected before the command reaches the hardware - no person and no AI can bypass a safety rule.", to: "/architectures/controller/#command" },
      { status: "live", text: "The history and the logs remember every value, every command and who gave it.", to: "/docs/platform/logs/" },
      { status: "live", text: "Roles and rights on every object: a guest, a viewer, an operator, an administrator.", to: "/architectures/network-security/#rights" },
      { status: "live", text: "Everything runs in containers; an update keeps the data, the migrations run by themselves.", to: "/architectures/standalone/#backups" },
      { status: "live", text: "System stamps: the whole configuration saved, downloaded and applied back, with a compatibility check first.", to: "/docs/platform/configuration/service/database/" },
      { status: "live", text: "A problem finds the right person: by email, in Telegram or through a webhook, by their role and hours; whoever takes it is shown to the others.", to: "/integrations/#notifications" },
      { status: "live", text: "Help where the question arises: a \"?\" on every page explains it and its parts, in your language, without the internet.", to: "/docs/platform/help/" },
    ],
    alt: "A site that keeps working on its own: the lights on, the batteries charging, no cable to the outside world",
  },
  extend: {
    eyebrow: "Extension",
    title: "Grows by packages, not by forks",
    lead: "A new device, bus or process is a package. A project for a site is built on top of the core - the core stays the same and keeps getting updates.",
    items: [
      { status: "live", text: "A package passes through every layer as one piece: the model, the logic, the interface, the documentation, the AI.", to: "/engineers/#package" },
      { status: "live", text: "A library of {n} device and process packages - energy, heating, aquariums, the nodes.", to: "/library/" },
      { status: "live", text: "Private packages built on the core may stay private.", to: "/engineers/#repos" },
      { status: "live", text: "A whole site can itself be a node of a bigger system - controlled from outside over MCP and the API, its safety rules kept on site.", to: "/architectures/multisite/#agent" },
      { status: "live", text: "The core is open source under the Apache 2.0 licence - use, change, sell; keep the notices." },
    ],
    repo: "The core on GitHub",
    library: "The library",
  },
  simple: {
    eyebrow: "Complex made simple",
    title: "The hard part stays inside",
    lead: "The point of the platform is that a complex site looks simple to the person who runs it.",
    cards: [
      { title: "Six layers, each with one job", text: "A new bus doesn't touch the processes; a new sensor doesn't touch the interface. That is what keeps a complex system simple.", to: "/platform/", more: "The platform" },
      { title: "One number for the light", text: "Watt-hours per day instead of nine channels in percent - the system computes the curve for every channel.", to: "/solutions/aquarium/", more: "Aquariums" },
      { title: "One screen for the energy", text: "Solar, wind, batteries, the grid and the prices on one page instead of a dozen inverter apps - and a month that cost half.", to: "/solutions/energy-costs/", more: "Energy costs" },
    ],
  },
  cta: { title: "See it running", lead: "The demo is the system itself, with simulated devices.", demo: "Open the live demo", platform: "How it is built" },
};
