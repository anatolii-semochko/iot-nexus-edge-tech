import type { WhyContent } from "./types";

export const en: WhyContent = {
  title: "Why Nexus Edge",
  description:
    "Why Nexus Edge exists: the problem with a zoo of isolated controllers, the requirements, what existed and why it didn't fit, the decisions behind the platform and what they gave.",
  eyebrow: "Why Nexus Edge",
  lead: "An engineering answer to a practical problem: the problem, the requirements, the options that existed, the decisions made - and what they gave.",
  toc: { problem: "The problem", requirements: "Requirements", options: "What existed", decisions: "Decisions", results: "What it gave", next: "What's next" },
  problem: {
    eyebrow: "How it started",
    title: "I needed a ninth light channel",
    paragraphs: [
      "I was designing a new aquarium system the usual way: a light controller, a temperature controller, CO2 and fertiliser dosing, a top-up by water level, flow and water-quality monitors. The best light controller on the market had eight channels. I needed nine. It could only be programmed over USB, and its brightness ran from 1 to 100 % - with no idea how much light the tank got in a day.",
      "Then, going over the drawings, I saw that the ninth channel was not the problem. The approach was - tested by aquarists for years and wrong at the root: a zoo of controllers, isolated from each other. None covers the whole need, they can't coordinate, each one is configured on its own. My house had the same zoo: the power supply, the batteries, the heating, the lights inside and out, the alarm and the access control. They all depend on the same weather - and none of them knows about the others.",
      "Every controller has to be set up, watched, serviced and retuned. Isolated timers drift apart, and the system falls out of step. They sit in different corners of the building, each asking for its own time and patience. Sooner or later the servicing slips, and the ending is known: the tank is neglected, the plants and the fish die, and it is taken down or turns into a dead pond.",
    ],
    needsTitle: "What I needed was different:",
    needs: [
      "no zoo of isolated controllers;",
      "no duplicates - the weather, the power, the water supply once, for every system;",
      "control and data in one place.",
    ],
    closing: [
      "The systems on the market didn't give me that. Home automation could not run a complex system of industrial devices; the rest were limited in what they did, closed in their architecture or capped by it. So I decided to build my own platform - flexible and open to extension.",
      "I put every end device on one network of cheap STM32 and ESP32 nodes. I brought every control point into one place and connected the outside services there too: prices, weather, calendars. On top I built one system able to serve it all - for the person, the interface, the simulator, the control processes and the AI. That is how Nexus Edge was born.",
    ],
    signature: "Anatolii Semochko, author of Nexus Edge",
    alt: "A house cut open: a controller for every system, cables tangled between them, the owner scratching his head",
  },
  requirements: {
    eyebrow: "Requirements",
    title: "What the system had to do",
    lead: "Six requirements came out of that story. Every decision below answers one of them.",
    cards: [
      { title: "One centre for control and data", text: "Every device, value and command in one place - for the person, the screen, the calendar, the simulator, the control processes and the AI." },
      { title: "No duplicates", text: "The weather, the power, the water supply and the prices are read once and serve every system." },
      { title: "Works without the internet", text: "Control runs on site. The cloud and the AI are helpers, not a dependency: when the line drops, the schedule still runs." },
      { title: "Safe by design", text: "A physically forbidden state is rejected before the command reaches the hardware." },
      { title: "Extends without a fork", text: "A new device, bus or process is a package, not a change to the core." },
      { title: "Cheap hardware", text: "A simple sensor, relay or pump needs no controller of its own - a cheap STM32 or ESP32 node serves it." },
    ],
  },
  options: {
    eyebrow: "What existed",
    title: "The options - and why they didn't fit",
    lead: "Before building anything, the obvious candidates. Each is good at what it was made for.",
    head: { name: "Option", good: "Strong at", short: "Why not here" },
    rows: [
      {
        name: "Vendor controllers",
        good: "Reliable, made for one job.",
        short: "Closed and isolated: one device, one app, its own data. No coordination with the others, and the limits are the vendor's - eight channels, not nine.",
      },
      {
        name: "Home automation (Home Assistant and the like)",
        good: "A huge community, thousands of integrations.",
        short: "Made for a home, not for industrial devices and long-running processes: no domain model, no safe states, no field buses such as CAN.",
      },
      {
        name: "PLC and SCADA",
        good: "The industrial standard, proven in plants.",
        short: "Expensive, closed and heavy to change; no simulation of the whole site, no AI working within set limits.",
      },
      {
        name: "Node-RED and custom scripts",
        good: "Quick to start, flexible.",
        short: "Flows, not a model: no history, rights or digital twin - and it grows into a system no one can maintain.",
      },
    ],
    note: "None of them was made for a whole site of simple devices with one brain on the spot. So the platform had to be built.",
  },
  decisions: {
    eyebrow: "Decisions",
    title: "How it is built - and why",
    lead: "Six decisions, each one tied to the requirements above.",
    cards: [
      { title: "Edge-first", text: "The whole system runs on a Raspberry Pi class computer on site, in containers, unattended. Nothing important waits for the cloud." },
      { title: "Cheap nodes on real buses", text: "STM32 nodes on CAN and ESP32 nodes on MQTT with our own firmware; EdgeX Foundry with our own CAN device-service as the gateway." },
      { title: "A digital twin for every device", text: "Every node and device is real or simulated, switched live - a site can be built and tested before the hardware arrives." },
      { title: "Packages (DNP)", text: "A device, a node or a process is one package that passes through all the layers: the model, the logic, the interface, the documentation, the AI." },
      { title: "AI within limits", text: "The assistant reads the system and proposes changes; it applies them only at the access level you gave it - Off, Confirm or Auto. The same tools are open to any agent over MCP." },
      { title: "Open", text: "The core is open source. A project for a site is built on top of it, not in a fork." },
    ],
    alt: "Six layers as steps: the nodes and devices, the gateway, the model, the bus and the history, the processes, the people and the AI",
  },
  results: {
    eyebrow: "What it gave",
    title: "The proof is running",
    cards: [
      { title: "A live demo", text: "An energy site, heating for a house and an office, three aquariums - all on the platform, now.", to: "demo" },
      { title: "€22,636 → €11,609", text: "A month of the energy site in the demo: what the energy would have cost without the system, and what was paid.", to: "/solutions/energy-costs/#proof" },
      { title: "A tank that runs for months", text: "Light by Wh per day, CO2 by pH, dosing and water changes - the aquarium is serviced by the system, not by memory.", to: "/solutions/aquarium/" },
      { title: "Documented", text: "A user guide in four languages, a library of packages and an MCP server for AI agents.", to: "/docs/" },
    ],
  },
  next: {
    eyebrow: "What's next",
    title: "The same core, further",
    text: "Processes whose results show weeks later are where one system with a camera, the history and the AI pays most.",
    chips: ["Beehives", "Vertical farms", "Painting lines", "Aquariums"],
    more: "Slow processes",
  },
  cta: { title: "See it running", lead: "The demo is the system itself, with simulated devices.", demo: "Open the live demo", author: "About the author" },
};
