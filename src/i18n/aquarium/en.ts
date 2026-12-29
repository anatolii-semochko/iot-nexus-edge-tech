import type { AqContent } from "./types";

// Facts from nexus-edge-aquarium AGENTS.md (the modules, their settings, calibrations and guards).
export const en: Omit<AqContent, "calibration" | "guides" | "groups"> = {
  title: "Aquarium systems automation",
  description:
    "Rasbora for aquariums: every service of a planted tank under control - circulation, filtration, heating, aeration, water change, CO2, fertilizers, probes, the light by Wh per day - with AI, calibration wizards, safety rules and a year of autonomy.",
  eyebrow: "Solutions - aquariums",
  lead: "A complete control system for an aquarium - or a whole fleet of them: every piece of equipment measured, driven and guarded, every service with its settings, calibrations and maintenance, an AI assistant on top. Built around the planted tank, the most demanding case, and open to any equipment a maker brings.",
  toc: {
    automation: "Automation and AI",
    light: "The light",
    autonomy: "A year of autonomy",
    directions: "Services in detail",
    partners: "For equipment makers",
  },

  automation: {
    eyebrow: "Maximum automation",
    title: "Every service of the tank - one system",
    lead: "The aquarium is split into services - filtration, heating, aeration, water change, UV, CO2, nutrition, the light. Each runs by its schedule or by its sensor, knows which services it depends on, and stops by itself when the water says so. A person sets targets; the system keeps them and reports what needs hands.",
    modules: [
      { title: "Aquarium Control - the base", text: "Heating, the circulation pump with a closed flow loop, aeration, the daily water change, UV, the water level, the room temperature, internal and external filters, the fresh-water filter's cartridges." },
      { title: "CO2 Control", text: "pH and its temperature, the cylinder's pressure, the bubble counter, the CO2 valve; gas or liquid CO2; four control modes, never in the dark." },
      { title: "Water Quality", text: "Dissolved O2 (% and mg/L), EC with TDS, NO3, NH4 - each probe optional, each with its zones, calibration and manual cross-checks." },
      { title: "Nutrient Dosing", text: "Five channels with peristaltic pumps and bottle level sensors; a daily dose before photosynthesis, the dosed volume checked against the bottles." },
      { title: "Light Control", text: "Eight main channels with their power measured, four external dimmer channels, a panel with a display, buttons and a buzzer; the light by Wh per day." },
      { title: "AI camera", text: "A camera node for image analysis: photos of the tank on schedule, read by an AI model - plants, algae, fish, the drop checker." },
    ],
    functionsTitle: "What the system does",
    functions: [
      "Keeps the temperature by a thermostat with interlocks - no heating without flow, at a low level or with a failed sensor",
      "Drives the circulation pump steplessly to a target flow in L/h; measures the filter's clogging against a calibrated curve",
      "Runs aeration by schedule or by dissolved oxygen; forces it on in an oxygen emergency whatever the schedule",
      "Changes water every day in metered doses through a meter, with guards on supply pressure, progress, overflow and a leaking valve",
      "Doses CO2 by the pH drop from the morning baseline, by a pH target, by mg/L through KH, or by schedule - only in the light period",
      "Doses five fertilizers before the light comes on; counts bottle levels in ml and the days they last",
      "Runs UV by schedule and counts lamp hours; internal filters as services with their own schedules",
      "Watches pH, O2, EC, NO3, NH4, temperatures in green / yellow / red zones; warns when a value stays off target",
      "Applies one matrix of safety rules - a condition (low level, overflow, no flow, low O2, low pH, overheating, a failed sensor) against every service: stop, force on or alarm",
      "Builds the maintenance list - cleanings, replacements, calibrations, manual tests, refills - with days left for every consumable",
      "Signals by groups: LEDs and buzzers on the nodes, message levels, quiet hours, a maintenance period that mutes the expected",
      "Keeps every value's history, statistics with energy use, photos, backups of the whole configuration",
    ],
    aiTitle: "AI in the tank's operation",
    aiLead: "The assistant works with the whole aquarium - its base module and every module attached to it - through the same tools a person uses, at the access level the owner gives it.",
    ai: [
      { title: "Expert on call", text: "Explains a curve, a message or a setting; searches the documentation; answers in the person's language." },
      { title: "Scheduled reviews", text: "Status analysis and Tank Health reports on a schedule; a Plant Growth review; the result waits in the reports." },
      { title: "Access levels", text: "Off, Confirm (it proposes, a person accepts) or Auto (it acts within its rights) - per assistant and per action." },
      { title: "Image analysis", text: "Photos from the camera node or the gallery read by a vision model: plants, algae, fish, the drop checker's color as a CO2 check." },
      { title: "Any model", text: "OpenAI, Anthropic or a local model; the same tools are open to external agents through an MCP server." },
      { title: "Installs equipment", text: "Can register an aquarium or a module from the Library by its description - virtual first, physical by one switch." },
    ],
    archTitle: "How it is built",
    arch: [
      "Each module is a node - an STM32 controller on one CAN bus; a sensor on RS-485 (a flow meter) is polled by its node over Modbus RTU",
      "One Raspberry Pi-class computer serves a fleet: a building with several aquariums of different configurations on one bus",
      "Every node and device is physical or simulated, switched live - the whole system runs and is tuned before the hardware is built",
      "Outputs that can do harm - the fresh-water valve, the CO2 valve, the dosing pumps - are timed leases: a lost controller can never leave them open",
      "A failed sensor reports an impossible value; every reading is range-checked and its age watched - a stale one hands control to the fallback",
      "Devices are found by their role, not by name - a module of another maker plugs in under the same roles",
    ],
  },

  light: {
    theses: [
      { title: "Energy, not percent", text: "The target is one number - Wh a day. The curve, the spectrum and the season only spread that dose over the day; change any of them and the plants still get the same light.", links: ["The day's dose: Wh instead of percent", "A season changes the day's shape, not the dose"] },
      { title: "Independent of the light fixture", text: "Every channel's power is measured and held in a closed loop: no LED curves, no driver tables, no calibration - a channel's maximum power is all the system needs.", links: ["Why this light is different", "The fixture and its channels"] },
      { title: "The light leads the rest", text: "CO2 opens before the light comes, fertilizers are dosed before photosynthesis - by the light's real day, not by a clock set apart from it.", links: ["CO2: a window around the light", "Fertilizers: a dose before the lights come on"] },
    ],
    storyShort: "Fifty years of counting the wrong thing - and the turn: set the day's light as a dose and count everything else from it.",
    articlesMore: "Every light article",
    eyebrow: "Innovation in the light",
    title: "The light, counted the right way",
    lead: "The light is the main input of a planted tank - and the one nobody measured. Rasbora sets the day's light energy as a number and keeps it exactly, whatever the curve, the spectrum or the season.",
    moreTitle: "The light module in the system",
    more: [
      "Eight main channels, each a pair - the commanded power and the power measured on the channel - so the light is checked, not assumed",
      "Spectrum templates, day curves, week / month / year profiles and programs - every light has its own library",
      "Smooth ramps on every change; the fast test plays a whole day in minutes",
      "A light panel with a display and buttons: auto, manual, a short and a long press",
      "CO2 and fertilizers follow the light's real day: CO2 opens before it, the dose comes before photosynthesis",
      "Four external dimmer channels for an extra light or a room light",
    ],
  },

  autonomy: {
    eyebrow: "A year of autonomy",
    title: "A tank that runs itself for a year",
    lead: "The goal is a high-tech planted tank the owner only trims and sometimes feeds - everything else automated for a year. That takes three things: the automation itself, reserves sized for a year, and a system that knows how much of every reserve is left.",
    items: [
      { title: "Water", text: "The daily water change in small doses - the water's chemistry stays flat; the fresh-water filter's cartridges counted in liters, each with its days left." },
      { title: "Fertilizers", text: "Bottles for months, the level of each read in ml; the daily dose checked against what the level dropped by - a jammed pump or a clogged hose shows within a day." },
      { title: "CO2", text: "The cylinder's pressure and its trend - or, for liquid CO2, the gas used counted from the bubbles; days left, a refill recognized by itself." },
      { title: "Light", text: "The same daily dose all year, seasons included; the lamp's channels checked against their measured power." },
      { title: "Probes", text: "Calibration reminders, manual tests compared with the probes, drift caught before it misleads the control." },
      { title: "Remote eyes", text: "The camera, the AI's scheduled reviews, the messages and the maintenance list - the owner knows the state of the tank from anywhere." },
      { title: "Food", text: "An automatic feeder with a year's supply - a concept that fits into the same services, schedules and reserves." },
      { title: "Fail-safe", text: "Every output that can hurt closes by itself; a restart brings everything back to a safe state - a running dose is never continued blind." },
    ],
    ownerTitle: "What is left to the owner",
    owner: [
      "Trimming the plants",
      "Sometimes feeding the fish - or refilling the feeder",
      "The work the maintenance list asks for, when it asks: a cleaning, a cartridge, a refill, a calibration",
    ],
  },

  directions: {
    eyebrow: "Services in detail",
    title: "Every direction of the tank's care",
    lead: "Each service - what it does, the equipment and how it is installed and connected, its configuration and settings, calibration, maintenance and protection.",
    back: "Aquarium systems automation",
    others: "Other services",
    guide: "In the user guide",
    prev: "Previous",
    next: "Next",
  },

  list: [
    {
      slug: "circulation",
      title: "Circulation",
      short: "A stepless pump closed on a target flow in L/h; the filter's clogging measured against a calibrated curve.",
      lead: "The circulation pump moves the tank's water through the external filter and the heater. The system does not just switch it on: it holds the flow the tank needs and reads the filter's state from how much power that flow takes.",
      sections: [
        {
          title: "What it does",
          points: [
            "Holds a target flow in L/h - a stepless PWM pump with the node ramping it smoothly",
            "Feed-forward from the calibration curve, then a slow integral correction - the flow settles without overshoot",
            "Clogging = 1 - flow / the calibrated flow at the same power, for the current filter path",
            "Tells a jammed pump or a blocked loop (no flow at real power) from slow clogging",
            "A sudden clogging step is read as a changed water path (a valve turned), not as dirt",
            "The calibrated flow at 100 % becomes the loop's gain and the flow gauge's scale",
          ],
        },
        {
          title: "Equipment and installation",
          points: [
            "A PWM-controlled circulation pump on the external loop",
            "A flow meter on RS-485 (Modbus RTU) in the loop, polled by the Aquarium Control node",
            "The supply pressure sensor at the filter head's inlet",
            "A tank without a pump is a valid profile: the pump and its meter are then absent everywhere, and nothing reports them as failed",
          ],
        },
        {
          title: "Configuration",
          points: [
            "The pump's power at 100 % and its rated maximum flow (until a calibration replaces it)",
            "The target flow; the no-flow threshold the other services depend on",
            "A schedule - all day by default; the services that depend on the flow: heating, UV, nutrition, CO2",
          ],
        },
        {
          title: "Calibration",
          text: [
            "The flow curve is calibrated from the panel: the pump stops until the flow settles, then sweeps 0 - 100 % over a set time (3 minutes by default) and stores L/h per 1 % of power. Readings are shifted by the pump's ramp and the sensor's update interval. A curve is kept for each filter path - the bio-filter alone, and with the optional filter pack in line. A calibration interrupted by a restart is cancelled with a message: its result would be wrong.",
          ],
        },
        {
          title: "Maintenance and protection",
          points: [
            "The clogging trend over 30 days predicts when the filter will need cleaning - it comes into the maintenance list",
            "No flow stops the heater and the CO2; a low level can stop the pump",
            "Messages: flow unreachable, not calibrated, no flow at X % power",
          ],
        },
      ],
    },
    {
      slug: "filtration",
      title: "Filtration",
      short: "Internal filters as services, an external loop with a bio-filter and an optional pack switched in and out.",
      lead: "A tank may have no filter at all, internal filters with their own pumps, an external loop - or all of them. The system knows each filter, its media volume and its efficiency, and the simulation counts its biological work.",
      sections: [
        {
          title: "What it does",
          points: [
            "Up to four filters in the profile: internal (in the tank, its own pump) or external (on the circulation loop)",
            "One permanent external bio-filter and any optional filters - one pack, switched into the loop and out together",
            "Each internal filter is a service: on / off, its own schedule, its parents, a relay line on the node",
            "The bio-filter works with the flow through it - a stopped pump stops nitrification, and the system knows it",
          ],
        },
        {
          title: "Equipment and installation",
          points: [
            "Internal filters on the node's relay lines (five on the Aquarium Control node)",
            "An external canister filter on the circulation loop; an optional filter (e.g. a carbon or a fine one) behind a bypass valve",
            "The person turns the bypass valve and marks the pack \"in line\" - the flow curve for that path is used from then",
          ],
        },
        {
          title: "Configuration",
          points: [
            "For each filter: the kind, the name, the media volume, the efficiency (low / middle / high), permanent or optional, internal or external placement",
            "The internal filters' schedules (all day by default) and whether a low level stops them",
          ],
        },
        {
          title: "How clogging is measured",
          figure: {
            pic: "aq-filter-clogging",
            alt: "The same pump power, 60 %: a clean filter passes 1400 L/h, a clogged one 980 L/h; on the screen between them the pump curve and a point 30 % below it",
            caption: "The same power, 60 %. The clean filter passes 1400 L/h, the clogged one 980: 30 % below the curve",
            layout: "full",
          },
          text: [
            "No separate clogging sensor is needed, a flow meter is enough. The system knows the pump's curve: how many litres per hour it gives at each percent of power with a clean filter. Dirt holds the water back, so the same power gives less flow. As many percent as the flow is below the curve, that much the filter is clogged.",
          ],
          parts: [
            {
              title: "Where the curve comes from",
              points: [
                "The calibration is started from the panel with a clean filter. The pump goes smoothly from 0 to 100 %, in 3 minutes by default, and the system records the flow.",
                "Each water path has its own curve: the bio-filter alone, or together with the optional filters.",
                "After that the pump works as usual: it holds the target flow and adds a little power as the filter clogs. The clogging is worked out all the time, nothing has to be stopped.",
              ],
              link: { label: "Flow calibration", page: "calibration-flow" },
            },
            {
              title: "What is not mistaken for clogging",
              points: [
                "The pump runs but almost no water moves - it is jammed or the loop is closed. That is an error, not 100 % clogging.",
                "The figure changed by 15 % or more within minutes - someone turned a valve and the water took another path. Dirt does not build up that fast.",
              ],
            },
            {
              title: "When to clean",
              points: [
                "From the last 30 days since the previous cleaning the system sees how fast the clogging grows, and the maintenance list shows the days left.",
                "If the target flow is not reached even at full power, a warning appears.",
              ],
              link: { label: "The maintenance list", page: "maintenance#the-maintenance-list" },
            },
            {
              title: "A bio-filter of the right size",
              text: [
                "A bio-filter with enough volume settles at a stable level after a while: the bacteria break organics down as fast as they arrive, and from then on it hardly clogs. On the graph that is a flat line. If the clogging keeps growing month after month, the filter is most likely too small for the tank, or coarse dirt reaches it.",
              ],
              link: { label: "The bio-filter calculator", page: "filtration#the-biological-filter" },
            },
          ],
        },
        {
          title: "Maintenance",
          points: [
            "\"Filter cleaned\" is recorded with its date; the flow curve can be recalibrated after it",
            "The clogging trend tells when the next cleaning is due",
            "The filters show on the tank's scene - the internal ones' rotors turn while they run",
          ],
        },
      ],
    },
    {
      slug: "heating",
      title: "Heating",
      short: "A thermostat with interlocks: never without flow, at a low level or with a failed sensor.",
      lead: "The heater is the device that can do the most harm in a tank. The system keeps the temperature in its band and keeps the heater off whenever heating would not be safe.",
      sections: [
        {
          title: "What it does",
          points: [
            "A thermostat between \"on below\" and \"off above\" - the band set in °C",
            "Forced off on a failed or stale water-temperature sensor",
            "Optionally off with no flow (the water does not carry the heat away) and at a low level (the heater may be out of the water)",
            "Overheating - the temperature a set margin above the band - stops the heater and raises an alarm",
            "A heater without a temperature sensor is kept off with a warning - never heating blind",
            "The room temperature is measured too and is part of the history and the statistics",
          ],
        },
        {
          title: "Equipment and installation",
          points: [
            "A heater on a relay of the Aquarium Control node; a water temperature probe; a room temperature sensor",
            "In the external loop the heater sits behind the filter - hence the flow interlock",
          ],
        },
        {
          title: "Configuration and settings",
          points: [
            "The band; the heater's power (it goes into the energy statistics)",
            "Its schedule (all day by default) and its parent - filtration",
            "The safety cells: stop on no flow, on a low level, the overheat margin",
          ],
        },
        {
          title: "Protection",
          points: [
            "The safety matrix decides, whatever the schedule",
            "Off-target warning when the temperature stays outside its band longer than set",
          ],
        },
      ],
    },
    {
      slug: "aeration",
      title: "Aeration and oxygen",
      short: "By schedule or by dissolved O2; forced on in an oxygen emergency whatever the settings.",
      lead: "A planted tank with CO2 needs little aeration by day and more at night. The system aerates by schedule, or by the oxygen actually dissolved in the water when a probe is there.",
      sections: [
        {
          title: "What it does",
          points: [
            "Schedule mode - windows in the day",
            "AUTO - by dissolved O2 %, with a Water Quality module's probe",
            "A failed or stale O2 probe falls back to the schedule by itself",
            "O2 below the emergency threshold (70 % by default) turns aeration on in any mode, even when it is switched off",
            "O2 too low for CO2 closes the CO2 valve - fish safety first",
          ],
        },
        {
          title: "Equipment",
          points: [
            "An air pump on a relay of the base node; its power for the statistics",
            "A DO probe (optional) on the Water Quality node",
          ],
        },
        {
          title: "Zones",
          text: ["Oxygen zones as agreed for a planted tank: red below 50 %, yellow 50 - 70 %, green 70 - 110 %, yellow 110 - 130 %, red above 130 %."],
        },
      ],
    },
    {
      slug: "water-change",
      title: "Water change",
      short: "The day's fresh water in metered doses, guarded against no supply, a stuck valve and overflow; the cartridges counted.",
      lead: "Small daily water changes keep the chemistry flat - the opposite of a big weekly change. The system gives the tank its share of fresh water every day in equal doses and measures every liter.",
      sections: [
        {
          title: "What it does",
          points: [
            "A daily percent of the tank's volume in equal doses at set times",
            "A dose is a timed lease on the fresh-water valve, measured by the meter and closed when complete",
            "Guards: no supply pressure, no meter progress, a dose timeout, overflow, a leaking valve (the meter moving while closed)",
            "After a restart a running dose is closed and counted by the meter - never continued blind",
            "Daylight-saving switches handled: a skipped hour shifts the dose, a repeated one runs it once",
          ],
        },
        {
          title: "Equipment and installation",
          points: [
            "A fresh-water valve (timed output), a volume meter, a supply pressure sensor",
            "An overflow and a low-level switch; the overflow stops fresh water at once",
            "A fresh-water filter with up to three cartridges",
          ],
        },
        {
          title: "Configuration",
          points: [
            "The tank's volume, the daily percent, the dose times",
            "The guards' values: the no-progress time, the leak volume and window",
            "The cartridges: names and their resource in liters, entered at a replacement",
          ],
        },
        {
          title: "Maintenance",
          points: [
            "Each cartridge: liters through it since its replacement, the share left, the days left by the daily change",
            "Warning and error thresholds per cartridge; \"cartridge replaced\" resets one",
            "Today's plan and what is done - on the service card",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/water/",
    },
    {
      slug: "co2",
      title: "CO2",
      short: "By the pH drop from the morning baseline - only in the light period; the cylinder and the bubbles watched.",
      lead: "CO2 makes a planted tank grow - and too much of it kills fish. The system doses it by what the water shows, only while the plants can use it, and watches the whole CO2 line.",
      sections: [
        {
          title: "Control modes",
          points: [
            "pH drop (default) - the target is the morning baseline minus 1.0; the baseline is the mean pH of the last 10 minutes before the window, once a day",
            "pH target - with two hysteresis fields",
            "CO2 in mg/L - a pH target computed through the latest KH test",
            "Schedule - the whole window",
          ],
        },
        {
          title: "The window",
          text: [
            "Never in the dark: the window is the light period of the attached light's real plan, with offsets before and after - CO2 starts before the light, so it is there when photosynthesis begins. Without a light - a schedule.",
          ],
        },
        {
          title: "Equipment and installation",
          points: [
            "A CO2 Control node: a pH probe with its temperature, a pressure gauge, a bubble counter, a CO2 valve",
            "Gas cylinders (pressure falls with what is left) or liquid CO2 (the vapour pressure holds until the liquid is gone - the used gas is counted from the bubbles)",
          ],
          cards: [
            {
              label: "The probe chamber",
              text: "All the probes in one chamber on the main line: the water around them is calm, and none has to hang in the tank",
              page: "water-quality#the-probe-chamber",
              pic: "aq-probe-chamber",
            },
            {
              label: "The CO2 supply system",
              text: "A reactor that dissolves the gas, lets foreign gases out by itself and loses nothing during maintenance",
              page: "co2-system#the-co2-system-of-rasbora",
              pic: "co2-circulating-mode",
            },
            {
              label: "The CO2 generator station",
              text: "The cylinders hold gas, not liquid: the pressure falls evenly with every gram, so the gauge always shows how much is left",
              page: "co2-generator-station#the-storage",
              pic: "co2-station-scheme",
            },
          ],
        },
        {
          title: "Watching the line",
          points: [
            "Valve open and settled: the bubbles out of their band - \"adjust the regulator\"",
            "Valve closed: any bubbles - the valve leaks",
            "The pressure's trend - the days left; a refill recognized by the pressure jump",
            "Daily pressure and bubbles kept for 60 days",
          ],
        },
        {
          title: "Protection",
          points: [
            "pH below its minimum or O2 below its minimum closes the valve - an error",
            "Optional: no flow, low level",
            "A failed pH probe - the schedule; no baseline yet - the schedule until the next window",
            "The valve is a 60-second lease renewed while needed - a lost controller closes it",
            "While the pH probe is calibrated, the valve stays closed",
          ],
        },
      ],
    },
    {
      slug: "fertilizers",
      title: "Fertilizers",
      short: "Five channels dosed before photosynthesis; bottles in ml, the dose checked against the level, two calibration wizards.",
      lead: "Fertilizers work when they are in the water as the light comes on. The system doses each channel once a day before the light, knows how much is in every bottle and proves every dose against the level.",
      sections: [
        {
          title: "What it does",
          points: [
            "Five channels, named by the user (N, P, K, Fe, Micro), each with its daily norm in ml",
            "One dose per channel a day: at a set time, or a set number of minutes before the light comes on",
            "Channels run one after another with a pause; a missed time is caught up within 2 hours",
            "Each dose is one timed window on the pump - the node ends it by itself",
            "The pump's current must stay in its band while it runs - a dry run or a jam shows at once",
          ],
        },
        {
          title: "Bottles and the daily check",
          points: [
            "Bottle levels read in ml through each bottle's calibration table; a reserve warning; days left by the norm",
            "Once a day, before the dose, the level's drop since the last refill is compared with the ml dispensed",
            "Beyond 5 % - a warning, beyond 10 % - an error: a clogged hose or a leaking line is found within a day",
            "A refill is recognized by the level jumping up",
          ],
        },
        {
          title: "Calibration",
          figure: {
            pic: "aq-fert-calibration",
            alt: "Calibration in four steps: an empty bottle, water poured in by measured portions, the pump draws the water out, a bottle with fertilizer",
            caption: "An empty bottle - water in measured portions - the pump draws it out to the bottom - the fertilizer is in, the system works",
            layout: "full",
          },
          text: [
            "To dose exactly, the system has to know two things: how much liquid is in each bottle and how much each pump delivers per second. It measures both by itself, with plain water.",
          ],
          parts: [
            {
              title: "What you do not need",
              points: [
                "Extra equipment: one measuring cup is enough",
                "Work on the mechanics: the pumps, tubes and sensors stay in place, nothing is disconnected",
                "A stop of the aquarium: circulation, filtration and the other services keep running, only the dosing waits",
                "Special knowledge: the interface guides each step, and the AI assistant answers questions",
              ],
            },
            {
              title: "How it goes",
              steps: [
                "Empty a bottle - one, several or all at once - and start the calibration. The system remembers the empty level.",
                "Pour in a measured portion of plain water and press the button. The system waits until the level settles and records the point.",
                "Repeat until the bottle is full, then finish: the level sensor is calibrated.",
                "Start the pump calibration. The bottle is already full, so there is nothing to prepare.",
                "The pump draws the water out in portions until the sensor shows an empty bottle. The volume divided by the pump's running time is its delivery rate.",
                "Pour in the fertilizer - the system returns to normal work.",
              ],
            },
            {
              title: "Which portion to take",
              text: [
                "The number of refills is the bottle's volume divided by the portion. A 2 L bottle and a portion of 100-200 ml give 10-20 refills, which is usually enough. The more points, the better the system knows the bottle's shape.",
              ],
              points: [
                "The portion should fit into the bottle's volume a whole number of times",
                "Too small a portion does not help: the sensor has to notice that the level rose",
                "The water from the bottles ends up in the tank: five bottles of 2 L are 10 L. Take water that is fit for a water change",
              ],
            },
          ],
          links: [{ label: "Bottle levels: the calibration in the interface", page: "calibration-bottles" }],
        },
        {
          title: "Equipment",
          points: [
            "A Nutrient Dosing node: five peristaltic pumps with current sensing, five bottle level sensors",
            "A low level in the tank can stop dosing",
          ],
        },
      ],
    },
    {
      slug: "water-quality",
      title: "Probes and water quality",
      short: "pH, O2, EC/TDS, NO3, NH4 in zones; step-by-step calibration with reference solutions; manual tests compared with the probes.",
      lead: "Every decision of the system rests on its probes - so the probes are checked as carefully as the water. Calibration is a guided procedure, and every manual test a person makes is compared with the probe it checks.",
      sections: [
        {
          title: "What is measured",
          points: [
            "pH (with its temperature), dissolved O2 in % and mg/L, EC with TDS (EC x 0.64), NO3, NH4, water and room temperatures",
            "Each probe optional; each value with its green / yellow / red zones, a target where it is controlled",
            "A failed probe is an error; a stale reading is dropped and the control falls back",
          ],
        },
        {
          title: "Probe calibration",
          text: [
            "A step-by-step wizard: each reference solution in turn - pH 7.00 / 4.01, EC 1413 µS/cm, NO3 10 / 100 mg/L, NH4 1 / 10 mg/L, O2 100 % in air. The live reading is polled every 2 seconds and is \"stable\" when five readings stay within tolerance; the person records the point. The summary gives the offset, and the slope with two points.",
            "While a probe is in a solution, the processes do not use it: CO2 keeps its valve closed, water quality publishes no value, no zone alarms are raised. Cancel or Save brings the probe back.",
          ],
        },
        {
          title: "Manual tests",
          points: [
            "KH, pH, NO3, NH4 and others recorded with their date and author",
            "A test less than 6 hours old that differs from the probe beyond a tolerance - \"Calibrate: pH reads X, test Y\"",
            "Reminders: manual tests due, probe calibration due, by their intervals",
            "KH from the latest test turns a CO2 target in mg/L into a pH target",
          ],
        },
        {
          title: "In the AI's hands",
          text: ["The drop checker on the camera's photo is an independent CO2 reading - the concept: the AI watches the pH probe's calibration against it."],
        },
      ],
      docs: "/docs/modules/aquarium/water/",
    },
    {
      slug: "uv",
      title: "UV sterilizer",
      short: "By schedule, lamp hours counted, the replacement reminded; off with no flow.",
      lead: "A UV sterilizer clears the water of algae spores and free-floating bacteria - if its lamp still works. The system runs it by schedule and counts every hour of the lamp.",
      sections: [
        {
          title: "What it does",
          points: [
            "Runs by its schedule; its parent is filtration - no flow, no UV",
            "Counts the lamp's hours; a replacement reminder by its resource",
            "A lamp never replaced in the system is \"not set up\" - the maintenance list asks to enter its resource",
            "A treatment is a specialist's manual operation - recorded, not scheduled",
          ],
        },
        {
          title: "Equipment",
          points: ["A UV sterilizer on a relay of the base node, on the circulation loop; its power for the statistics"],
        },
      ],
    },
    {
      slug: "light",
      title: "Light",
      short: "The day's light set in Wh and kept exactly - spectrum, curves, seasons, programs, each channel's power measured.",
      lead: "The light module turns the light from a side effect of settings into a controlled input: the daily energy is the target, everything else is computed from it.",
      sections: [
        {
          title: "What it does",
          points: [
            "The target is Wh per day; a per-minute, per-channel table keeps the spectrum and the curve's shape while hitting the day's Wh exactly",
            "When the fixture cannot give the target, the panel shows the difference instead of hiding it",
            "Smooth ramps on every change; the fast test plays the day in minutes",
          ],
        },
        {
          title: "Settings",
          points: [
            "Spectrum templates - the share of each channel",
            "Day curves - the shape of the day",
            "Week, month and year profiles and programs - the seasons",
            "Every light keeps its own library - an aquarium is an isolated system",
          ],
        },
        {
          title: "Equipment and connection",
          gallery: { caption: "Prototype", pics: [{ pic: "light-node-prototype-1", alt: "The light node's prototype (1)" }, { pic: "light-node-prototype-2", alt: "The light node's prototype (2)" }, { pic: "light-node-prototype-3", alt: "The light node's prototype (3)" }] },
          points: [
            "A Light Control node: eight main channels, each with a power driver and a power sensor (the commanded and the measured watts), four external dimmer channels",
            "A panel node: a display, three buttons (auto, a short and a long manual press), a buzzer",
            "The node is designed to hold each channel's watts whatever the LEDs (constant power with feedback) - the number is physical, not an estimate",
          ],
        },
        {
          title: "Protection",
          text: [
            "The light has four levels of protection. The first two work on the node itself and depend neither on the server nor on the network.",
          ],
          parts: [
            {
              title: "1. The channel's power limit",
              text: [
                "Each channel's maximum power is set in the interface and kept in the node's memory, even without mains. Whatever command arrives, the node does not exceed the limit and reports that the channel is limited. A channel without a limit does not switch on.",
              ],
              link: { label: "Where the channel's limit is set", page: "light-setup#2-the-channels-in-the-system" },
            },
            {
              title: "2. Constant control on the node",
              text: [
                "The same feedback that holds the set watts also watches for faults. The node measures each channel's current more than ten times a second.",
              ],
              points: [
                "The power went over the limit - the node lowers it at once and, if that does not help, switches the channel off",
                "A broken LED string or a silent sensor - the channel is switched off",
                "The channel is off but current flows - the node reports a faulty driver",
                "A channel switched off by a fault does not come back by itself until the error is reset or the node restarted",
              ],
              link: { label: "The node, the drivers and the power sensors", page: "light#equipment-and-connection" },
            },
            {
              title: "3. The node's link with the system",
              text: [
                "Every second the node confirms that it works. When it falls silent for a few seconds, the system reports that the node does not answer. If the node's own program hangs, a watchdog timer restarts it; the light is off during the restart.",
                "If the system is gone but the node works, the node holds the last set power, and the first two levels of protection stay in force.",
              ],
              link: { label: "How the system signals a fault", page: "safety#signaling" },
            },
            {
              title: "4. The check in the system",
              text: [
                "The light process compares the measured watts with the set ones. If a channel falls short by more than the tolerance and for longer than the set time, an error appears with both numbers. That is how a failed LED string, a driver or a bad contact shows.",
              ],
              link: { label: "Message levels", page: "safety#message-levels" },
            },
          ],
        },
      ],
      docs: "/docs/modules/aquarium/light/",
    },
    {
      slug: "safety",
      title: "Safety and signaling",
      short: "One matrix of rules - every condition against every service; LEDs and buzzers, message levels, quiet hours.",
      lead: "Safety is not scattered over the modules: one evaluator decides what each measured condition does to each service - and every module follows its verdict, whatever its schedule.",
      sections: [
        {
          title: "The safety matrix",
          points: [
            "Conditions: low level, overflow, no flow, O2 critically low, O2 low for CO2, pH too low, overheating, a failed temperature sensor",
            "Against every service present: stop, force on, or alarm - a cell per pair",
            "Rows only for conditions the tank's devices measure, columns only for its services",
            "The thresholds are the real settings the processes read; built-in cells are locked",
          ],
        },
        {
          title: "Dependencies between services",
          points: [
            "Each service has parents: heating, UV and nutrition depend on filtration; CO2 on filtration and the light",
            "A parent switched off locks its dependants; a parent standing still holds them",
            "A schedule conflict - a service scheduled while its parent is not - is marked in the settings",
          ],
        },
        {
          title: "Signaling",
          points: [
            "Status LEDs on the nodes show the worst state; buzzers sound for the selected message groups",
            "Message levels per service - how a warning or an error sounds: silent, continuous, N beeps every S seconds",
            "Quiet hours: warnings silent, errors from a set level",
            "Without the controller, the nodes fall back to their own alarm LED",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/maintenance/",
    },
    {
      slug: "maintenance",
      title: "Maintenance and service",
      short: "The maintenance list with days left, maintenance periods, history, photos, backups.",
      lead: "The system tells the owner what needs hands and when - and makes the work itself safe: a maintenance period switches off what the work needs and brings everything back at the end.",
      sections: [
        {
          title: "The maintenance list",
          points: [
            "Computed on the server from the same data the dashboard draws: cleanings, replacements, refills, calibrations, manual tests",
            "Each item in its zone: red - an error or a supply ended; yellow - soon; with days left",
            "New consumables never set up in the system come first - \"enter its resource\"",
          ],
        },
        {
          title: "Maintenance period",
          points: [
            "Save the normal state - which services are on, their AUTO modes, the light, the devices switched off",
            "Start a period - the countdown; only critical messages during it (overflow, oxygen, pH, overheating)",
            "At the end - or on Stop - the normal state is restored by itself, logged",
          ],
        },
        {
          title: "Service tools",
          points: [
            "The service cards: each service's state, value, schedule and settings at a glance",
            "Devices switched on and off one by one - physically off",
            "The profile: the tank, fish and plants, filters, equipment, CO2, nutrients, location, the responsible person",
            "History of every value, statistics with energy use, the changes log",
            "A photo gallery with the AI's analysis; backups of the whole configuration - save, download, apply to another tank",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/maintenance/",
    },
  ],

  partners: {
    seoTitle: "For aquarium equipment makers",
    description: "For makers of aquarium lights, pumps, dosers and controllers: a new feature in your device, shared control with one dashboard, a modular product line, AI.",
    eyebrow: "For equipment makers",
    line: "Making pumps, lights, CO2 systems or controllers? How your equipment fits this system",
    lineLink: "For equipment makers",
  },
};
