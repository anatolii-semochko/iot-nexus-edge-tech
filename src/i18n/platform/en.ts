// The Platform page in English (the Ukrainian one - uk.ts - is the original).
import type { PlatformContent } from "./types";

export const en: PlatformContent = {
  title: "From the sensor to the decision - on one computer",
  lead: "The sensor by the machine, the process that runs it and the AI assistant all work on the same data, on one computer right on site. The screen opens in any browser: by the machine, in the office or on a phone on the road, over secure remote access.",
  diagramTitle: "The way a value travels",
  diagramLead: "The platform has six layers, and every value passes through them in turn. Click a layer to read about it in detail.",
  steps: [
    { title: "Field", text: "Sensors, pumps, STM32 and ESP32 nodes on CAN, Modbus and MQTT", to: "#devices" },
    { title: "Gateway", text: "EdgeX Foundry and the device-service: one door for every protocol", to: "#gateway" },
    { title: "Model", text: "Nodes, devices, roles, rooms - physical or simulated", to: "#model" },
    { title: "Bus and history", text: "Every value and command live, charts, logs", to: "#bus" },
    { title: "Processes", text: "Run the site on their own, with no internet", to: "#processes" },
    { title: "People and AI", text: "Dashboard, roles, assistant, MCP: everyone sees the same data", to: "#people" },
  ],
  journey: {
    title: "An example: 25.8 °C in an aquarium's water",
    lead: "How one reading becomes, in a fraction of a second, a decision, a line of history and a figure on a screen.",
    picture: { name: "journey", alt: "One value's way: the probe in the aquarium, the node under it, messages on the orange CAN cable to the Rasbora cabinet; from it the command back to the heater, the history's chart, the operator's screen and a phone" },
    steps: [
      "A DS18B20 reports the temperature over 1-Wire. The node under the tank reads it several times a second, drops the noise and sees the water 0.2 °C cooler. That is over its threshold, so it sends the value down the CAN bus. With no change it would send only its heartbeat, which shows the node is alive.",
      "The device-service on the computer takes the CAN frame, recognises the node and the device and passes on not bytes but a value: \"Planted Aquascape, temperature, 25.8 °C, 08:14:03\".",
      "The model knows that this is the water sensor of this very aquarium and what role it has. A simulated sensor would take the same way.",
      "The value becomes an event on the bus and goes into the history. Whether it came from CAN, MQTT or the simulation no longer matters: everyone sees the same record.",
      "The aquarium's process gets the event and decides to switch the heater on. Before the command goes down, the state check makes sure the heater and the cooler will never run together.",
      "At the same moment the figure changes on the operator's Dashboard and the command appears in the log with its author. The AI assistant, when asked, sees what the person sees.",
    ],
  },
  devices: {
    eyebrow: "01 / Field - the devices",
    title: "The devices: what measures and what acts",
    lead: "A device is one measurement or one action: the water's temperature, the pressure in a receiver, a pump's relay. Sensors and actuators are wired to a node; equipment with a controller of its own goes straight onto the bus. In the system they look the same: a role, a value, a unit and a time.",
    parts: [
      {
        id: "sense",
        title: "Sensors tell what is going on",
        text: "Temperature, pressure, level, pH, current, power. A camera is a sensor too: the AI looks at the picture, and what it finds becomes one more reading. The system knows where each sensor stands, which values are normal for it and when it last answered. If it goes quiet or shows the impossible, you can see it, and no process runs on a made-up figure.",
        built: [{ label: "The device catalogue", to: "/library/#device" }, { label: "pH, conductivity, level", to: "/solutions/aquarium/water-quality/" }, "Pressure, flow, power", { label: "AI camera", to: "/library/#node" }],
        alt: "On a platform: a pressure gauge on a pipe, a probe in a glass of water, an energy meter and a camera on a tripod",
      },
      {
        id: "act",
        title: "Actuators do the work",
        text: "A relay, a pump, a valve, a heater, a lamp, a motor. Some only need \"on\" and \"off\"; others are given a brightness, a speed or a temperature. Wherever possible the system keeps a measurement beside the command. If the pump was switched on and there is no current, a person hears about it at once, not the next morning.",
        built: [{ label: "The device catalogue", to: "/library/#device" }, "Valves, motors, heaters", { label: "Dosing pumps", to: "/solutions/aquarium/fertilizers/" }, { label: "Light: channels and power", to: "/solutions/aquarium/light/" }],
        alt: "On a platform: a pump, a motorised valve on a pipe, a dosing pump with its bottle and a lamp over a plant",
      },
      {
        id: "ready",
        title: "Equipment that already has a controller",
        text: "A meter, an inverter, a frequency drive, a heat pump, a PLC. There is no need to replace them: the system reads the values from their interface and, where allowed, writes set points. The machine keeps its own protection. If there is no controller, or its protocol is closed, a node with sensors and relays goes beside it.",
        built: [{ label: "Modbus RTU / TCP", to: "/protocols/modbus/#equipment" }, { label: "CANopen", to: "/protocols/can/#canopen" }, { label: "A PLC under Rasbora", to: "/protocols/opcua/#plc" }, { label: "Old machines", to: "/your-equipment/" }],
        alt: "On a platform: a compressor with a screen, a frequency drive with its motor, a PLC in a small cabinet and a heat pump",
      },
    ],
    twin: { text: "Every device can be physical or simulated.", label: "How the twin works", to: "#model" },
  },
  node: {
    lead: "Small controllers right at the machines read the sensors, carry out the commands and keep everything safe when the computer above them goes quiet.",
    parts: [
      "Reads its sensors many times a second, drops the noise and sends what has changed. A heartbeat every second shows the node is alive.",
      "Measures out a pump's dose and runs a slow sunrise by itself, to the millisecond. And it measures what really happened.",
      "A float stops the pump, overheating cuts the heater - at once, with no command from above. When the link is down, the node holds its last plan within safe limits.",
      "Wired nodes share one CAN bus, wireless ones speak MQTT. Ready-made equipment connects over Modbus or CANopen.",
    ],
    more: "How a node is made: sensors, firmware, twin",
  },
  more: "More detail",
  sections: [
    {
      id: "gateway",
      eyebrow: "02 / Gateway",
      title: "Every device comes in through one door",
      text: "Every maker has its own protocol. So that a change of equipment doesn't mean rewriting the logic, everything comes in through one gateway and looks the same from then on: a device, its value, the time, the unit.",
      details: [
        "Under the door is EdgeX Foundry, the open edge platform hosted by the Linux Foundation (LF Edge), tied to no vendor, processor or operating system. The buses are served by our own device-service in Go: CAN through SocketCAN - an ordinary Linux network interface, Modbus RTU and TCP for meters, inverters and controllers, and MQTT for the wireless nodes. Each bus plugs in through one transport interface, so the next bus is one more package, not a rewrite of the core.",
        "The world around the site comes in through the same door: the energy exchange's prices, the weather forecast, the holiday calendar. To a process, tomorrow's price is a value just like the water's temperature.",
      ],
      points: [
        "Devices found by their role (heater, pump, meter) and registered live, with no restart",
        "Virtual devices for everything not built yet - with the same profiles and commands",
        "Outside sources - prices, weather, calendars - next to the site's own sensors",
      ],
      visual: "devices-expanded",
      alt: "The Devices page: a device expanded - its backend, its EdgeX name, its value and settings",
      picture: { name: "gateway", alt: "One door: the cables of the nodes (CAN), a compressor (RS-485) and an inverter (Ethernet), a wireless node's Wi-Fi and the prices and weather from outside all enter the cabinet through one lit door" },
      links: [
        { label: "No limits by bus or vendor", to: "/capabilities/#universal" },
        { label: "Devices in the docs", to: "/docs/platform/devices/devices/" },
      ],
    },
    {
      id: "model",
      eyebrow: "03 / Model",
      title: "The site lives in the system as a model",
      text: "The system knows the whole site: which nodes and devices there are, what role each has, which processes use them, and in which building, on which floor and in which room they stand. The processes, the Dashboard and the AI all work with this model.",
      details: [
        "Every node and device in the model can be physical or simulated, and switches between the two live. A simulated one gives the values a real one would and takes the same commands. That is how a system is built and checked before the first sensor is bought, and how a broken node is replaced by its twin for a day without the rest of the site noticing.",
        "The model also knows what must never happen. State rules live at the node - \"the heater and the cooler never run together\", for one. A command that would lead to a forbidden state is refused before it reaches the hardware, whoever sent it: a person, a process or the AI.",
      ],
      points: [
        "Physical / simulated per node, switched with no restart",
        "Node and device types from the Library, with their limits, photos and docs",
        "Forbidden states refused before a command goes onto the bus",
      ],
      visual: "simulator",
      alt: "The simulator: simulated nodes and devices with their values",
      links: [
        { label: "A twin before the hardware", to: "/hardware/#node-twin" },
        { label: "The simulator in the docs", to: "/docs/platform/devices/simulator/" },
      ],
    },
    {
      id: "bus",
      eyebrow: "04 / Bus and history",
      title: "Everything on the buses is seen at once - and remembered",
      text: "Every value, command and change of state is an event on one bus. A process listens to its own devices, the log to everything, the Dashboard to what your role sees. A new listener breaks nothing.",
      details: [
        "Events reach the browser over a WebSocket, so the screen updates itself, with no refresh button - but each person gets only the objects they have rights to. What is worth keeping goes into TimescaleDB: time series with hourly and daily aggregates the database maintains itself in the background - which is why a year's chart opens as fast as an hour's.",
        "Next to it live the logs: who gave a command, when and on whose behalf - a person, a process or the AI - and the processes' messages at three levels (warning, error, message) with groups, sound and light on the operator's node.",
      ],
      points: [
        "Time series with hourly and daily aggregates",
        "Logs of commands, devices and messages - with their authors",
        "Warnings and errors by level and group, a notification centre, messages by email, Telegram and webhook",
      ],
      visual: "live-events",
      alt: "Live events: values, commands and messages the moment they happen",
      picture: { name: "bus", alt: "The ring of events: values and commands travel round it; a process, the history's database, the logs and a screen listen to it, a node on the bus feeds it" },
      links: [
        { label: "What goes through which channel", to: "/engineers/data-flow/#channels" },
        { label: "Logs", to: "/docs/platform/logs/logs/" },
      ],
    },
    {
      id: "processes",
      eyebrow: "05 / Processes",
      title: "Control that doesn't wait for a person",
      text: "A process is the control logic of one kind: a building's heating, an energy field, an aquarium's light, a service technician's round. It reads its devices, decides, gives commands and tells people what happened. All of it on site, with no internet.",
      details: [
        "A process's settings are checked against its kind's schema, so a wrong setting shows before it is saved, not when something breaks. If someone changed the same settings meanwhile, the save is refused - no one's work is overwritten silently. A process may act on a person's behalf: their rights and their name in the logs - that is how a maintenance process does a technician's work.",
        "Every command takes the same path whoever its author is - a person on the Dashboard, the process itself or the AI's proposal - and passes the same safety checks. Meanwhile the node keeps its own limits, so even the platform stopping won't leave a pump running dry.",
      ],
      points: [
        "Settings with a schema, commands, groups, messages at three levels",
        "Safety rules no command can break - neither a person's nor the AI's",
        "A node keeps its task even when the platform is silent",
      ],
      visual: "processes-expanded",
      alt: "The Processes page: the energy field's process expanded - its panel, modes and batteries",
      links: [
        { label: "How the processes work", to: "/processes/" },
        { label: "Modules: energy, heating, weather", to: "/docs/modules/" },
      ],
    },
    {
      id: "people",
      eyebrow: "06 / People and AI",
      title: "Everyone looks at the same data - each at their own",
      text: "A role sets what a person sees, controls and configures. The owner sees everything, the heating operator their buildings, a tenant only their unit and its meter. The AI assistant works under the same rules.",
      details: [
        "The server checks the rights, so the interface never shows what the role lacks and never lets it do what it isn't allowed to. A role covers objects, sections and pages, and the header shows which one you are in now.",
        "The Dashboard is a tree of folders, avatars and components, the same for every site: a building, a floor, a room, a device. Each role sees its own, in four languages, light or dark. A site can open itself to everyone with no sign-in - a guest role shows the public page you chose for it.",
        "The AI assistant is one more participant under the same rules. It sees what a person in that role sees, explains, analyses and proposes changes, and for each area a person decides: read only, every change confirmed, or actions on its own with a log. Through MCP the same tools are open to your own agents - each with its own service account and roles.",
      ],
      points: [
        "A Dashboard per role, guest roles for public pages",
        "The AI at Off / Confirm / Auto per area",
        "MCP for your own agents - with their roles and a log of calls",
      ],
      visual: "roles",
      alt: "The Roles page: what each role may see and change",
      links: [
        { label: "Integrations and AI", to: "/integrations/" },
        { label: "Roles in the demo", to: "/docs/getting-started/roles/" },
        { label: "The AI assistant in the docs", to: "/docs/ai/" },
      ],
    },
    {
      id: "operations",
      eyebrow: "On site",
      title: "Runs unattended on modest hardware",
      text: "The whole system is a set of Docker Compose containers on one computer, from a Raspberry Pi to an industrial server. The schedules, the rules, the history and the interface work with no internet. It is needed only for prices, the weather forecast and a cloud AI model, if you chose one.",
      details: [
        "The web interface opens from any browser on the site's network or through a secure entrance from outside, and the data stays on site. A system stamp backs up everything - the settings, the model, the history - and restores it on new hardware; the logs can be downloaded or cleared, host commands run from the interface.",
      ],
      points: [
        "No cloud account for working on site",
        "System stamps: backup and restore",
        "REST API and MCP for integrations",
      ],
      visual: "stack",
      alt: "",
      links: [
        { label: "Raspberry Pi or a server", to: "/hardware/raspberry-pi/" },
        { label: "Operations in the docs", to: "/docs/operations/" },
      ],
    },
  ],
  stackBox: {
    title: "One computer on site",
    site: "Raspberry Pi or a server, Docker Compose",
    groups: [
      { title: "Hardware", items: ["EdgeX Foundry", "device-service (Go): CAN, Modbus, MQTT"] },
      { title: "Core", items: ["api: the model, rights, AI", "orchestrator: the processes' tick"] },
      { title: "Bus", items: ["RabbitMQ", "WebSocket gateway"] },
      { title: "Data", items: ["PostgreSQL + TimescaleDB", "Redis: live values"] },
      { title: "Interface", items: ["React, four languages"] },
    ],
    // the outside services and the people / agents - each to its page (2026-12-01, the user; the phone - the demo on a phone, 2026-12-02)
    outside: { label: "From outside, if you want", items: [{ text: "prices", to: "/integrations/#services" }, { text: "weather", to: "/docs/modules/weather/" }, { text: "a cloud AI model", to: "/docs/ai/connections/" }] },
    people: [
      { label: "People", items: [{ text: "a browser", to: "/docs/platform/dashboard/" }, { text: "a phone", to: "/docs/examples/phone/" }] },
      { label: "agents", items: [{ text: "MCP", to: "/integrations/#mcp" }] },
    ],
  },
  sourcesTitle: "Sources",
};
