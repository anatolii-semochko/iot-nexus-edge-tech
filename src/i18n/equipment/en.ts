import type { EquipmentContent } from "./types";

export const en: EquipmentContent = {
  title: "A system for your equipment",
  description:
    "Nexus Edge for a company's equipment: new control for old machines instead of new machines, upgrades for working ones, adapters for the ones that don't fit, one system over scattered ones - or an integrated site from scratch.",
  eyebrow: "Your equipment",
  slogan: "Old machines and new. Simple sites and complex. One control system.",
  lead: "A press without automation, a compressor with a timer, a line where every machine has its own controller and nobody sees the whole. Replacing them is the expensive answer. Giving them one control system is usually the better one.",
  status: { live: "Live", possible: "Possible", planned: "Planned" },
  kinds: {
    eyebrow: "What we do",
    title: "Five kinds of work",
    cards: [
      { tag: "01 / Modernise", title: "Control for machines that have none", text: "Sensors, drives and relays on a machine that runs by hand or by a switch - and it joins a system with schedules, protections and history." },
      { tag: "02 / Upgrade", title: "More from machines that work", text: "A machine with a simple controller keeps it; the system adds what it lacks - a schedule by prices or by weather, remote control, alarms, energy accounting." },
      { tag: "03 / Adapt", title: "The one that doesn't fit", text: "A different interface, a closed protocol, an odd signal - an adapter node translates it, or the machine gets its own control on our node." },
      { tag: "04 / Unite", title: "One system over many", text: "Separate controllers, separate apps, separate systems - brought into one place, where they share data and act together." },
      { tag: "05 / Build", title: "An integrated site from scratch", text: "A new workshop, greenhouse, farm or energy site designed as one system from the first drawing." },
    ],
  },
  choice: {
    eyebrow: "The choice",
    title: "Buy new - or give the old one new control",
    lead: "A working machine is often mechanically sound; what it lacks is control. That is the cheaper part to replace.",
    head: { what: "", buy: "New equipment", ours: "Modernisation with Nexus Edge" },
    rows: [
      { what: "Investment", buy: "The whole machine", ours: "Sensors, nodes and the work - usually a fraction" },
      { what: "Lead time", buy: "Weeks to months of delivery", ours: "Days to weeks, parts from stock" },
      { what: "Downtime", buy: "Dismantling, installation, start-up", ours: "Hours per machine; the system is tested on a digital twin first" },
      { what: "What stays", buy: "Nothing - the old one is scrapped", ours: "The machine, its foundation, the operators' experience" },
      { what: "What you get", buy: "A new machine with its own closed controller", ours: "Your machines in one system: schedules, protections, history, the AI" },
    ],
  },
  example: {
    eyebrow: "An example estimate",
    title: "A 15 kW screw compressor",
    lead: "An illustration, not a client case: the parts to give an old compressor full control - pressure, temperature, current, vibration, run hours, a schedule and protections.",
    head: { part: "Part", price: "Approx. price" },
    rows: [
      { part: "Pressure transducer 0-16 bar, 4-20 mA", price: "€40-80" },
      { part: "Two temperature sensors (oil, air)", price: "€20-40" },
      { part: "Current transformer for the motor", price: "€25-50" },
      { part: "Vibration sensor", price: "€30-120" },
      { part: "STM32 node with CAN, relay outputs", price: "€30-60" },
      { part: "Enclosure, wiring, terminals", price: "€60-120" },
      { part: "Raspberry Pi class server (shared by the whole site)", price: "€120-200" },
    ],
    total: { part: "Parts", price: "≈ €325-670" },
    compare: "A new 15 kW screw compressor: roughly €8,000-15,000.",
    note: "Prices are approximate, 2026, without the work and the electrician; the point is the order of magnitude.",
  },
  machines: {
    eyebrow: "What can be modernised",
    title: "Equipment that is worth more than its controller",
    chips: ["Presses", "Compressors", "Machine tools", "Dryers", "Pumping stations", "Boiler rooms", "Heat pumps", "Ventilation", "Greenhouses", "Farm equipment", "Aquariums and aquaculture", "Solar and storage"],
  },
  how: {
    eyebrow: "How it works",
    title: "From a sensor on the machine to one system",
    lead: "The machine stays as it is. Around it - what the system needs to see it and to act on it.",
    chain: [
      { title: "Sensors and actuators", text: "Temperature, pressure, current, vibration, level; drives, relays, valves." },
      { title: "A node", text: "A cheap STM32 or ESP32 node with our firmware - or the machine's own interface, such as Modbus." },
      { title: "One system", text: "Nexus Edge on site: the model of every machine, its processes, its screen." },
    ],
    gets: [
      { status: "live", text: "Schedules and control loops - by time, by prices, by weather, by another machine's state." },
      { status: "live", text: "Protections: a forbidden state is rejected before it reaches the machine." },
      { status: "live", text: "History, alarms by level and group, every command with its author." },
      { status: "live", text: "Energy and money: what each machine consumed and what it cost." },
      { status: "live", text: "The AI assistant - reads the machines, proposes changes within the rights you gave." },
      { status: "possible", text: "Run-hour counters and servicing by the machine's condition - vibration, temperature, current trends." },
    ],
  },
  project: {
    eyebrow: "How a project goes",
    title: "Four steps, the first one before any hardware",
    steps: [
      { title: "Audit", text: "The equipment, the processes, what is measured and what isn't, what should change." },
      { title: "Simulation", text: "The site is built as a digital twin - every machine simulated - and the control is tested before anything is wired." },
      { title: "Installation", text: "The nodes and sensors are fitted machine by machine, each switched from simulated to real live." },
      { title: "Service and growth", text: "The system is maintained and extended: a new machine, a new process, a new report - as packages." },
    ],
    power: "Mains-voltage work on 230 / 400 V equipment is done together with a licensed local electrician; we bring the system, the nodes and the control.",
  },
  proof: {
    eyebrow: "Already running",
    title: "The same core, in the live demo",
    cards: [
      { title: "Energy", text: "Solar, wind, batteries and the grid by prices - a month that cost half.", to: "/solutions/energy-costs/" },
      { title: "Heating", text: "Heat pumps and storage for a house and an office, by weather and tariffs.", to: "/docs/modules/heating/" },
      { title: "Aquariums", text: "Light by Wh per day, CO2 by pH, dosing - a tank that runs for months.", to: "/solutions/aquarium/" },
      { title: "Slow processes", text: "Beehives, vertical farms, painting lines - where results show weeks later.", to: "/solutions/slow-processes/" },
    ],
  },
  cta: { title: "Tell us about your equipment", lead: "What runs, what is missing, what should change - the first conversation costs nothing.", contact: "Write an e-mail", linkedin: "LinkedIn", author: "About the author" },
  alt: "An old press with new sensors and a small node on its side, a faint ray from it to a Nexus Edge cabinet",
};
