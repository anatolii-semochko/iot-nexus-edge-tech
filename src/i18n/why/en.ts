import type { WhyContent } from "./types";

export const en: WhyContent = {
  title: "Why Rasbora",
  description:
    "Where Rasbora came from: one light channel was missing, and the real trouble turned out to be a zoo of controllers. Six requirements, what was on the market, how the system is built and what came of it.",
  eyebrow: "Why Rasbora",
  slogan: "One brain instead of a zoo of controllers",
  lead: "Every system in a building has a controller of its own, and none of them knows about the others. This is how a platform grew out of that nuisance: what was missing, what was already on the market, and what we decided.",
  alt: "A compressor, a heat pump and a board on a shop floor are wired to one cabinet, and from it a link runs to a house",
  toc: { problem: "The start", requirements: "Requirements", options: "What existed", decisions: "Decisions", results: "What came of it", next: "Next" },
  problem: {
    eyebrow: "How it started",
    title: "It all started with an aquarium",
    parts: [
      {
        title: "I needed a ninth light channel",
        text: [
          "I was designing a new aquarium the way everyone does: one controller for the light, another for the temperature, then CO2, fertilizers, top-up, flow and water parameters.",
          "The best light controller on the market had eight channels. I needed nine. It could only be set up over USB, it knew brightness in per cent, and it had no idea how much light the tank got in a day.",
        ],
        alt: "A controller with eight sockets: eight lamps are lit, the ninth is dark and its plug lies on the floor",
      },
      {
        title: "The channel wasn't the problem",
        text: [
          "Going over the drawings, I saw that the approach itself was wrong. It was a zoo of controllers: each does one thing, each is set up separately, and they can't come to terms with each other.",
          "My house had the same zoo: power, batteries, heating, lights, security. All of them depend on the same weather, and none knows about the others.",
        ],
        alt: "A house cut open: a controller for every system, tangled cables between them, the owner scratching their head",
      },
      {
        title: "How it ends",
        text: [
          "Timers drift apart, controllers hang in different corners, and each wants its share of time and patience. Sooner or later the upkeep gets put off.",
          "The rest is well known: plants and fish die, and the tank is taken down or turns into a dead pond.",
        ],
        alt: "A neglected aquarium overgrown with algae, its owner beside it, hands spread",
      },
    ],
    needsTitle: "I wanted something else:",
    needs: ["no zoo of separate controllers;", "weather, power and water read once for every system;", "control and data in one place."],
    closing:
      "There was nothing like it on the market, so I built my own. I put every device on one network with cheap STM32 and ESP32 boards and brought prices, weather and calendars into it. On top went one system for people, processes, the simulator and the AI. That is how Rasbora was born.",
    signature: "Anatolii Semochko, author of Rasbora",
  },
  requirements: {
    eyebrow: "Requirements",
    title: "What the system had to do",
    lead: "Six requirements came out of this story.",
    cards: [
      { title: "One centre", text: "Every device, value and command in one place, shared by people, processes, the calendar, the simulator and the AI.", alt: "The Rasbora cabinet in the middle, with machines, a compressor and an aquarium connected to it" },
      { title: "Nothing twice", text: "Weather, prices, power and water are read once and serve every system.", alt: "One cabinet on an island shares weather, prices, screens and bills with everything around it" },
      { title: "Works without the internet", text: "Everything is decided on site. The cloud and the AI help, but if the link goes down, the schedule still runs.", alt: "A site under a dome keeps working although its cable to the cloud is cut" },
      { title: "Nothing dangerous gets through", text: "A command that breaks a safety rule is rejected before it reaches the hardware.", alt: "A command from a screen passes a gate with a shield and only then goes to the compressor" },
      { title: "Grows without rework", text: "A new device, bus or process is a package. The core stays as it is.", alt: "Four crates as packages: a device, a gauge, a process and a node" },
      { title: "Simple hardware", text: "A sensor, a relay or a pump needs no controller of its own: a cheap STM32 or ESP32 node is enough.", alt: "A board, a gauge and a pump in identical sockets of one bus, with a free place for a new one" },
    ],
  },
  options: {
    eyebrow: "What existed",
    title: "Why not take something ready",
    lead: "First we looked at what was already there. Each option is good at its own job.",
    head: { name: "Option", good: "What it does well", short: "Why it didn't fit" },
    rows: [
      { name: "Manufacturers' controllers", good: "Reliable, made for one task.", short: "Closed: an app of their own, data of their own. They don't talk to the others, and the maker sets the ceiling: eight channels, not nine." },
      { name: "Home automation (Home Assistant and others)", good: "A huge community, thousands of integrations.", short: "Made for a home. Industrial devices, the CAN bus, safe states and processes lasting weeks aren't its job." },
      { name: "PLC and SCADA", good: "The industrial standard, proven in factories.", short: "Expensive, closed, hard to change. You can't simulate the whole site, and there is no AI with clear permissions." },
      { name: "Node-RED and your own scripts", good: "A quick start, complete freedom.", short: "There are flows, but no history, no rights, no digital twin. In a year or two nobody can find their way around it." },
    ],
    note: "None of them was made for a whole site where simple devices share one brain on the spot. So we built the platform.",
  },
  decisions: {
    eyebrow: "Decisions",
    title: "How it is built",
    lead: "Six decisions answer the six requirements.",
    cards: [
      { title: "Everything on site", text: "The system lives on a Raspberry Pi class computer right at the site and runs unattended. Nothing important waits for the cloud." },
      { title: "Cheap nodes on real buses", text: "STM32 on CAN and ESP32 on MQTT, with our own firmware. Between them and the system stands the EdgeX Foundry gateway." },
      { title: "A twin for every device", text: "Any node can be swapped for a simulation and back while the system runs. You test the site before the hardware arrives." },
      { title: "Packages (DNP)", text: "A device, a node or a process comes as one package: the model, the logic, the screen, the help and what the AI should know." },
      { title: "An AI with clear permissions", text: "The assistant reads the system and proposes changes. You set the level: Off, Confirm - only with your consent, or Auto - by itself. Over MCP any other agent works the same way." },
      { title: "Open source", text: "The core is open. Your project is built on top of it, not in a separate copy." },
    ],
    alt: "Six layers as steps: nodes and devices, the gateway, the model, the bus and history, processes, people and the AI",
  },
  results: {
    eyebrow: "What came of it",
    title: "It already works",
    cards: [
      { title: "A live demo", text: "Energy, heating, a metal shop and aquariums on one platform. You can walk in right now.", to: "demo", alt: "The demo's energy screen: power, battery charge, price, strategy" },
      { title: "€42,649 → €20,771", text: "A month of the demo's energy site: what the energy would have cost without the system and what it came to with it.", to: "/solutions/energy-costs/#proof", alt: "A building with panels and turbines, its contented owner beside it" },
      { title: "An aquarium the system looks after", text: "Light, CO2, fertilizers and water changes: the system remembers the upkeep, so people don't have to.", to: "/solutions/aquarium/", alt: "An aquarium with filters, tanks and a CO2 bottle on one line" },
      { title: "All of it documented", text: "A guide in four languages, a library of packages, and documentation the AI reads too.", to: "/docs/", alt: "The Library's page: a list of devices with descriptions" },
    ],
  },
  next: {
    eyebrow: "Next",
    title: "The best part is where results take weeks",
    text: "A beehive, a farm or a paint line doesn't show a mistake at once. That is where a camera, history and an AI in one system help most.",
    chips: ["Beehives", "Vertical farms", "Paint lines", "Aquariums"],
    more: "Slow processes",
    alt: "Four small islands in a row: an aquarium, beehives, a vertical farm and a paint line, a camera at each",
  },
  cta: { title: "See how it works", lead: "The demo is the same system; only the devices are simulated.", demo: "Open the live demo", author: "About the author" },
};
