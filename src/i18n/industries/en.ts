// The industries block in English (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const en: IndustriesContent = {
  capsTitle: "What Nexus Edge does in any industry",
  capsLead: "Industries differ, but the automation tasks repeat. Here is what the platform brings to any site - from a workshop to a greenhouse.",
  caps: [
    {
      title: "It brings old equipment with no automation at all to life",
      text: "By industry estimates, most machines on factory floors still have no link to the digital world. Nexus Edge doesn't ask to replace them: current, pressure and temperature sensors and a node for a few euros beside the machine give it a state, a log, alarms and control - a 1990s machine tool runs in one system with a new one.",
      links: [
        { label: "Your equipment", to: "/your-equipment/" },
        { label: "STM32 nodes", to: "/hardware/stm32/" },
      ],
    },
    {
      title: "It brings equipment of different makers and standards into one system",
      text: "Modbus, CAN, MQTT, proprietary protocols, outside services - every device comes in through one gateway and becomes part of one model of the site. One maker's compressor, another's inverter and a third's sensors are run from one place by the same rules.",
      links: [
        { label: "Integrations", to: "/integrations/" },
        { label: "Platform", to: "/platform/" },
      ],
    },
    {
      title: "It builds automation from scratch",
      text: "From an STM32 or ESP32 node for a few euros to an industrial server - one stack from the firmware to the interface. The system can be built and checked on the simulator before the first sensor is bought, then switched to real hardware part by part.",
      links: [
        { label: "Hardware", to: "/solutions/#hardware" },
        { label: "Raspberry Pi or a server", to: "/hardware/raspberry-pi/" },
      ],
    },
    {
      title: "It controls smartly, not by a timer",
      text: "Day-ahead plans by the prices and the weather forecast, strategies for different kinds of days, a choice by the most similar days in the history - and the Ledger showing every day, in money, what it gave.",
      links: [
        { label: "How costs come down", to: "/solutions/energy-costs/" },
        { label: "The energy in the demo", to: "demo:energy" },
      ],
    },
    {
      title: "It uses AI - within the limits you set",
      text: "The assistant explains, checks, plans and proposes changes - for the whole system or one package. For each area a person decides: read only, every change confirmed, or actions on its own with a log. Through MCP the same tools are open to your own agents.",
      links: [
        { label: "Capabilities", to: "/capabilities/" },
        { label: "The AI Assistant in the demo", to: "demo:ai" },
      ],
    },
    {
      title: "It holds complex multi-level systems",
      text: "Building - floor - room - device, a fleet of sites in one interface, roles and rights on every object. Safety lives at the node: a float switch stops a pump even with no link to the server, and the server sees what happened.",
      links: [
        { label: "The node and its firmware", to: "/platform/#node" },
        { label: "Why Nexus Edge", to: "/why/" },
      ],
    },
  ],
  listTitle: "Industries - the most in demand first",
  listLead: "The order follows the demand on the edge automation market and where the platform brings the most out of the ordinary.",
  problem: "The task",
  does: "What Nexus Edge does",
  imagePending: "The picture is coming",
  items: [
    {
      title: "Energy and microgrids",
      problem: "Solar panels, wind turbines, batteries and a grid whose tariff changes every hour: charging \"when the sun shines\" is no longer enough, and every mistake costs money every day. By market reports, energy is the fastest-growing field of edge automation.",
      does: [
        "A plan for every 15 minutes by the day-ahead prices and the weather forecast",
        "Strategies for different days - least cost, self-sufficiency, a reserve before a storm",
        "Island mode and safe behaviour when the grid goes down",
        "The Ledger: what the energy would have cost without the system and what was really paid",
      ],
      links: [
        { label: "How costs come down", to: "/solutions/energy-costs/" },
        { label: "The energy in the demo", to: "demo:energy" },
      ],
      image: "A microgrid island in the site's style: solar panels, wind turbines, a row of batteries and a house, energy lines to a Nexus Edge cabinet; a price chart aside, evening light.",
    },
    {
      title: "Manufacturing: modernising the shop floor",
      problem: "A shop has run for years on machines with no telemetry: downtime is noticed late, repairs come when it's already broken. Compressed air on its own: about 10% of a typical plant's electricity, and a neglected system can lose 20-30% of its compressed air to leaks.",
      does: [
        "Each machine's state and downtime from current and vibration sensors - without touching its own control",
        "Compressors: staged starts, even wear, consumption and leaks in figures",
        "A warning before a failure, by the trend, not after it",
        "Energy by the tariff: heavy work in the cheap hours",
      ],
      links: [
        { label: "Your equipment", to: "/your-equipment/" },
        { label: "Integrations", to: "/integrations/" },
      ],
      image: "A workshop: an old machine tool and a compressor with small glowing sensor nodes, thin rays from them to one Nexus Edge cabinet; an engineer with a tablet.",
    },
    {
      title: "Buildings and heat",
      problem: "Heat pumps, tanks and fan coils in a house, an office or a workshop often run \"as the installer set them\": they heat in the dearest hours and don't know which tenant used how much.",
      does: [
        "Heat stored in the tanks when energy is cheap or the sun shines",
        "Every room with its own setpoint, schedule and comfort margin",
        "A meter for every unit - a tenant's bill without arguments",
        "Heating as part of the energy: one system sees both the heat and the power",
      ],
      links: [
        { label: "The heating in the demo", to: "demo:heating" },
        { label: "How costs come down", to: "/solutions/energy-costs/" },
      ],
      image: "An office building in section: floors with rooms, a heat pump and a tank in the basement, warm and cool flows through the floors, the units' meters.",
    },
    {
      title: "Cold chain and food",
      problem: "A cold room that quietly warmed up overnight means written-off goods and trouble at an audit. Temperature logs for HACCP are still often kept by hand.",
      does: [
        "Every room's temperature without a break, an alarm the moment it leaves its limits",
        "The audit's log builds itself - every value and every action with its time and author",
        "The cooling compressors by the tariff, with cold stored before the dear hours",
        "The AI notices a room that started to hold the cold worse, before a failure",
      ],
      links: [
        { label: "Platform", to: "/platform/" },
        { label: "Capabilities", to: "/capabilities/" },
      ],
      image: "A cold store: rows of rooms with frost on the doors, a glowing sensor on each, a wall panel with temperature bars, one room highlighted in yellow.",
    },
    {
      title: "Logistics and warehouses",
      problem: "Big warehouses and vehicle fleets mean climate zones, chargers, gates and lighting run by separate systems that know nothing about one another.",
      does: [
        "The zones' climate and light by schedule and occupancy",
        "Vehicle charging in the cheap hours, never above the connection's power",
        "Gates, sensors and alarms in one picture",
        "Many sites - one interface with rights for each",
      ],
      links: [
        { label: "Integrations", to: "/integrations/" },
        { label: "ESP32 nodes", to: "/hardware/esp32/" },
      ],
      image: "A hangar warehouse: racks of pallets, a forklift on charge, light zones of different brightness, solar panels on the roof.",
    },
    {
      title: "Agriculture",
      problem: "Greenhouses, open fields, vertical farms and apiaries are slow processes: what you do today shows weeks later, when it's too late to fix.",
      does: [
        "A greenhouse's climate, irrigation and light by the weather, the soil and the plants' state",
        "A camera and computer vision compare the field every day with how it was",
        "The AI notices a drift weeks before the eye does",
        "Battery ESP32 nodes where no wire reaches",
      ],
      links: [
        { label: "Slow processes", to: "/solutions/slow-processes/" },
        { label: "ESP32 nodes", to: "/hardware/esp32/" },
      ],
      image: "A greenhouse and a field side by side: rows of plants, a camera drone over the field, beehives at the edge, small solar sensors in the soil.",
    },
    {
      title: "Water and pumping stations",
      problem: "A pump running dry or against a closed valve dies in minutes, and a station is often noticed only when the water stops.",
      does: [
        "Levels, pressure and the pumps' current without a break - dry running and jams seen at once",
        "Protection at the node: the pump stops by itself, even with no link",
        "Pumps taking turns, even wear",
        "Energy by the tariff: the reservoirs filled in the cheap hours",
      ],
      links: [
        { label: "The node and its firmware", to: "/platform/#node" },
        { label: "STM32 nodes", to: "/hardware/stm32/" },
      ],
      image: "A pumping station: two pumps with pipes, a reservoir with a level gauge, a control cabinet, glowing pressure sensors on the pipes.",
    },
    {
      title: "Labs, pharma and winemaking",
      problem: "Here precision and proof matter: the fermentation temperature, the time, the order of the steps - and the answer to \"who changed what, and when\".",
      does: [
        "Precise control of temperatures and processes with a log of every action",
        "The whole system simulated before the hardware - a recipe checked with no risk to a batch",
        "Roles and rights: the operator sees theirs, the technologist theirs",
        "The AI watches the curves and explains a drift",
      ],
      links: [
        { label: "Capabilities", to: "/capabilities/" },
        { label: "Platform", to: "/platform/" },
      ],
      image: "A winery and a lab: fermentation tanks with temperature sensors, a lab bench with flasks, fermentation curves on a screen.",
    },
    {
      title: "Aquariums, aquaculture and zoos",
      problem: "Living systems don't forgive failures: a few hours without oxygen or with a stuck heater, and the loss is beyond repair. Caring for them by hand every day takes hours.",
      does: [
        "Light, CO2, fertilisers, water changes, filters and probes - as one system",
        "Safe failure: every output that could harm closes by itself",
        "The maintenance and the supplies listed months ahead",
        "An aquarium designed to run on its own for a year",
      ],
      links: [
        { label: "Aquarium systems automation", to: "/solutions/aquarium/" },
        { label: "The aquarium in the demo", to: "demo:aquarium" },
      ],
      image: "A planted tank in the site's style: an aquarium with plants and fish, a lamp over it, a CO2 cylinder and fertiliser bottles in the cabinet, glowing nodes.",
    },
  ],
  sourcesTitle: "Sources",
};
