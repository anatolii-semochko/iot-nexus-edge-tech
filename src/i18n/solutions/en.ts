import type { SolutionsContent } from "./types";

export const en: SolutionsContent = {
  seoTitle: "Solutions: energy, workshop, old machines, aquariums",
  title: "Solutions for a building, a workshop, a greenhouse and an aquarium",
  lead: "For each one: what the system does and what it brings. The building, the workshop and the aquarium already run in the demo on simulated equipment - open them right now.",
  tiles: [
    "A building's energy and heat",
    "A metal shop",
    "Old equipment",
    "Greenhouses and fields",
    "Aquariums",
  ],
  energy: {
    eyebrow: "A building's energy and heat",
    title: "Heating, sun and batteries on one plan",
    text: "Every 15 minutes the system checks the price, the weather and what people need, and decides: buy energy, take it from the battery or store it as heat in a tank.",
    points: [
      "How the system picks a strategy for the day",
      "What the savings depend on",
      "What keeps working without the grid or the internet",
    ],
    more: "How the costs come down",
    cards: [
      { title: "Heating planned a day ahead", text: "Heat pumps warm the tanks in the cheap hours, and the rooms keep their own temperature on a timetable. A meter in every unit shows how much each tenant used." },
      { title: "A plan that gets sharper every day", text: "In the evening the system compares the forecast with what happened and sees which strategy would have been best. Tomorrow's plan takes it into account." },
    ],
  },
  factory: { eyebrow: "Manufacturing" },
  equipment: {
    eyebrow: "Old equipment",
    title: "The machine still works. It lacks control",
    text: [
      "A press with no automation or a compressor on a timer doesn't have to be replaced. Sensors and a small node give it a screen, a history, warnings and a timetable, while its own controller and protections stay in place.",
      "Compressed air is a good place to start. It takes about 10% of a typical plant's electricity, and leaks waste up to 20-30% of the air.",
    ],
    figure: "€325-700 instead of €3,300-14,000",
    figureNote: "Approximate price of the parts for a 15 kW screw compressor against a new one. Labour and VAT not included.",
    cards: [
      { title: "Examples with prices", text: "A compressor, a moulding machine, a boiler house: the list of parts and what each one costs." },
      { title: "Buy new or upgrade the old", text: "Investment, lead time, downtime and risks side by side in one table." },
      { title: "For those who refurbish to sell", text: "The buyer sees the graphs of a test run instead of hearing promises." },
    ],
    more: "A system for your equipment",
  },
  farm: {
    eyebrow: "Greenhouses, fields and apiaries",
    title: "A farm you can see into every day",
    text: "Soil sensors, the greenhouse, a drone and the hives send their data to one system. It waters, airs and lights by the weather and the state of the plants, and warns of a change while it is still easy to put right.",
    cards: [
      { title: "Greenhouse", text: "Climate, watering and light follow the weather and the growth phase. A camera on a rail along the beds measures leaves, berries and the share of yellow." },
      { title: "Field", text: "Moisture sensors run on batteries with a solar panel, no cable needed. The drone flies the same route every time and shows exactly where treatment is needed." },
      { title: "Vertical farm", text: "The nutrient solution and the light of each shelf are adjusted by the colour of the leaves and burnt tips." },
      { title: "Apiary", text: "Activity at the hive entrance is recorded all season, so a weak colony shows early, without opening the hive more than needed." },
    ],
    note: "Image analysis, dosing and light programs are already in the platform. Your farm's sensors and drives are added in the project.",
    more: "How a photo becomes figures",
    slow: "Why it pays not to hurry",
  },
  aquarium: {
    eyebrow: "Aquariums, aquaculture, zoos",
    title: "An aquarium that looks after itself for a year",
    text: "Light, CO2, fertilizers, water changes and filters work as one system. A few hours without oxygen or with a heater stuck on cost the fish their lives, so the node closes every dangerous output by itself, even with no link to the server.",
    cards: [
      { title: "How the system is built", text: "Designing and building the automation that looks after an aquarium: approaches, common problems and their solutions." },
      { title: "A year without routine", text: "How much water, fertilizer and CO2 to store so the tank lives a year without you." },
      { title: "Light as a dose", text: "What matters to plants is the energy per day, not the percent on a dimmer." },
      { title: "A CO2 generation station", text: "Gas for a year with no cylinder refills: the scheme, the safety and the sizing." },
    ],
    links: [
      "Every service of the tank",
      "Calibrating probes and pumps",
      "Why a failure is safe",
    ],
    makers: "For equipment makers",
  },
  calcs: {
    eyebrow: "Calculators",
    title: "Work it out for your own site",
    lead: "No sign-up. Put in your own figures and see roughly what it costs and what it saves.",
    co2: { title: "CO2 station", text: "How many cylinders, how much reagent and money a year of gas takes" },
  },
  industries: {
    eyebrow: "Other industries",
    title: "Where else it is needed",
    lead: "The Library has no ready packages for these industries yet. The control, the history, the alarms and the simulation are already in the platform; your site's devices and logic are added in the project.",
    own: {
      title: "Your industry isn't here?",
      text: "If a site has sensors, drives and rules by which a person runs them, those rules can move into the system.",
      points: [
        "We start with one machine or one area",
        "The logic is first tested on the simulator",
        "Then the real equipment is connected part by part",
      ],
      link: "Where to start",
    },
  },
  base: {
    eyebrow: "Under the hood",
    title: "What all these solutions stand on",
    lead: "The same platform runs in every example. Only the packages with the devices and the logic differ.",
    aiTitle: "What the AI assistant does",
    note: "The demo's equipment is simulated. Drivers for your inverters, batteries and pumps are added in the project.",
  },
};
