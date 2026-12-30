// The system article's stage 3 (the user's notes ne-development/content-notices/Aquarium description.txt,
// 2026-12-10): new articles (`pages`) and sections added to the existing service pages (`extra`), English
// first - the other languages written in stage 5. The numbers are the equipment scheme's (equipment.ts).
import type { AqDirection, AqSection } from "./types";

export const buildEn: { pages: AqDirection[]; extra: Record<string, AqSection[]> } = {
  pages: [
    {
      slug: "water-path",
      group: "article",
      title: "The water path: intake, drain and plumbing",
      short: "How water leaves the tank and comes back: two intakes, a level that never drifts, a drain with backwash, branches from the top and a loop that refills without air locks.",
      lead: "Everything in the loop depends on how the water gets out of the tank and back. Two intakes, one drain manifold and a few plumbing rules give a tank whose level never drifts, whose biofilter is backwashed in fifteen seconds and whose loop refills after service without a single air lock.",
      sections: [
        {
          title: "Intake and drain",
          figure: {
            pic: "water-release",
            alt: "The intake and drain scheme: the bottom intake, the surface skimmer, the mechanical filter and the drain valves",
            caption: "The intake and the drain",
            layout: "side",
            legend: [1, 4, 5, 6, 7, 8],
          },
          text: [
            "Two openings take water out of the tank, and they do different jobs. The bottom intake 1 - a mesh strainer with a mesh fine enough for the tank's fish and shrimp - feeds the treatment loop. The surface skimmer 7 feeds nothing: it is the tank's overflow, and everything above its edge leaves for the drain manifold 8 and the sewer.",
            "Right after the intake the water passes the mechanical filter 4, a three-way housing that stops the coarse and middle-sized dirt before it reaches the probes and the pump. Its bottom outlet goes to the drain through the valve 5: open it for a few seconds and the housing flushes itself; keep it open and the whole tank drains through it - a full drain without a hose and a bucket.",
          ],
        },
        {
          title: "A level that cannot drift",
          text: [
            "The water level is not regulated - it is built in. The edge of the surface skimmer 7 is the level: whatever comes in above it, from the fresh-water dose or the first fill, leaves through it. So the daily water change is exact by construction: the fresh-water meter counts the liters that come in, and the same liters leave through the skimmer, taking the surface film and the leftover food with them.",
            "The skimmer drains the water that was just treated as well, so the fertilizers are best dosed away from the water-change window - otherwise part of a dose goes down the drain before the plants take it.",
            "Two sensors watch for what the geometry cannot handle. The level sensor 24 sees a rising level - a blocked skimmer or drain - and the system stops the fresh water at once. The floor leak sensor 25 lies at the lowest point under the cabinet and sees what 24 never will: a leaking joint, a cracked filter housing, a hose that slipped off.",
          ],
        },
        {
          title: "Three ways through the glass",
          points: [
            "Through the bottom - hidden and the most reliable; the glass must be drilled when the tank is made.",
            "Through the side wall at the height of the level - just as reliable, visible from the side.",
            "Over the rim, through a U-shaped siphon filled with water - no drilling at all, but an air bubble that breaks the siphon stops the drain while the fresh water keeps coming. Without the level sensor 24 that floods the room; with it, the system stops the fresh water and raises an alarm. The least reliable way - only where the glass cannot be drilled.",
          ],
        },
        {
          title: "Backwash in fifteen seconds",
          text: [
            "A biofilter loses its throughput slowly as the sludge builds up. A short backwash usually brings it back without opening the filter:",
          ],
          steps: [
            "Stop the circulation pump 12.",
            "Close the intake valve 2.",
            "Open the backwash valve 6 for 10 - 15 seconds: the tank's water runs backwards through the return line and the loop, lifts the sludge out of the biofilter's media and leaves for the drain.",
            "Close 6, open 2, start the pump.",
          ],
          points: [
            "The water lost goes back with the next fresh-water dose - the backwash costs a few liters, not a filter cleaning.",
            "The drain 6 joins the main line from below, the only branch that does: every backwash takes the sediment from the line's lowest point too.",
            "The flow's clogging trend shows whether the backwash helped - the same number that told it was due.",
          ],
        },
        {
          title: "Plumbing rules",
          points: [
            "Branches join the main line from the top - the probe chamber 9, the fresh water 23, the fertilizers 29: dirt heavier than water cannot settle into their valves and sensors.",
            "Water fills the loop from the bottom up through every part, and air leaves through the tank's inlet and outlet and the automatic vents at the high points (9, 30, 39). No air locks - the classic headache of restarting an external filter after a cleaning.",
            "Drained for service, the loop keeps water only in the filter housings; the valves 2 and 41 cut it off from the tank, the vent 3 lets it empty.",
            "A union on both sides of every device: any of them comes out without draining the tank.",
            "Every valve, elbow and union takes some of the flow. The system does not guess it: the flow calibration measures the real loop, fittings and all, and every filter path gets its own curve.",
          ],
          links: [
            { label: "Circulation: the flow and its calibration", page: "circulation" },
            { label: "Water change: the doses and their guards", page: "water-change" },
            { label: "Safety and signaling", page: "safety" },
          ],
        },
        {
          title: "Pipe size",
          text: [
            "A line too thin eats the pump's head and is noisy; one too thick costs more and slows the water enough for dirt to settle. The diameter follows from the flow the tank needs and the length of the loop.",
          ],
          calc: "pipe",
          links: [{ label: "Designing and building an automated aquarium maintenance system: approaches, problems, solutions", page: "system" }],
        },
      ],
    },
    {
      slug: "co2-system",
      group: "article",
      title: "CO2 for a planted tank: sources, dosing, dissolving",
      short: "Where the CO2 comes from, how much the tank needs and how to tell, how the gas gets into the water - and the CO2 system of Rasbora, built so nothing is lost and nothing needs hands.",
      lead: "Carbon is what a plant is built of, and in a densely planted tank the fish and the air cannot supply enough of it. Added CO2 makes the difference between plants that survive and plants that grow - and it is the part of the tank that asks for the most attention. Here is the whole chain, and how it can run without anyone watching it.",
      sections: [
        {
          title: "Why a planted tank needs CO2",
          text: [
            "About 45 % of a plant's dry mass is carbon. An aquatic plant takes it from the water through its leaves - as dissolved CO2 and, less readily and only in some species, as bicarbonate - not through its roots. In a tank the CO2 comes from the breathing of the fish and the bacteria and, slowly, from the air through the surface. For a few plants that is enough; for a dense, fast-growing planting it is the limit everything else waits for: more light and more fertilizer without the carbon only grow algae.",
            "A CO2 system has three parts: the source, the dosing, and the dissolving of the gas in the water. Each comes in several kinds.",
          ],
        },
        {
          title: "Sources",
          figure: {
            pic: "aq-co2-sources",
            alt: "Five CO2 sources side by side: tablets, a mini cylinder, a two-bottle generator, a steel generator, a liquid CO2 cylinder",
            caption: "From left: tablets, a disposable mini cylinder, the two-bottle generator, the steel medium-pressure generator, the liquid CO2 cylinder",
            layout: "full",
          },
          points: [
            "Tablets or liquid carbon - no equipment, a simple start and simple dosing; but the consumables are expensive, the dosing is by hand, and they suit only very small tanks. A hopper could automate tablets - the money is better spent on another source.",
            "Disposable mini cylinders - little equipment, but a cylinder holds a few dozen grams; frequent replacement makes them expensive and keeps a person busy.",
            "A low-pressure generator (1 - 3 bar) - plastic bottles with water, baking soda and citric acid: the cheapest CO2 at home, made from what is at hand. The pressure rises and falls with the reaction, the dosing with it; a filling lasts weeks at best and the bottles need watching.",
            "A medium-pressure generator (20 - 30 bar) - a steel cylinder of 1 - 5 liters with a wide neck for the refill: the same soda and acid, sold in any grocery, cheap and durable. The pressure falls slowly and steadily instead of jumping, the regulation is comfortable. Its limit is the amount: one liter of the vessel gives about 40 g of CO2.",
            "A high-pressure cylinder with liquid CO2 (1 - 15 liters) - the reference: about 750 g of CO2 per liter of the cylinder at a steady 57 bar (at 20 °C), months of autonomy, stable dosing. Its condition is a refill service nearby - not everyone has one.",
          ],
          text: [
            "The difference in numbers: to hold the CO2 of one liter of a liquid cylinder as gas at 25 bar, a vessel of about 15 liters is needed - and a generator of about 18 liters, since the reagents and their solution take their share of the space. The author's choice after years with a liquid cylinder and no refill service near: the medium-pressure generator.",
          ],
        },
        {
          title: "CO2 generation station",
          figure: { pic: "co2-station-scheme", alt: "The CO2 generation station's drawing", layout: "side" },
          text: [
            "A big tank or several tanks? No refill service for liquid CO2 near you? Existing generators need refilling too often? There is an answer.",
          ],
          points: [
            "The generators only make the gas, high-pressure cylinders store it: the reserve grows with every cylinder - to a year and more.",
            "The generators are filled almost to the brim and refilled as a whole group - a few sessions a year, when it suits you.",
            "The CO2 supply never pauses while the generators are refilled.",
            "A three-stage moisture separator gives dry gas - the cylinders, the regulator and the valve are spared.",
            "Relief and check valves protect every part; the storage pressure is 25 bar, less than half of a liquid CO2 cylinder's.",
            "A pressure sensor in place of the gauge - and Rasbora counts how many days the reserve lasts.",
            "Cheap reagents sold everywhere: baking soda and citric acid.",
            "The article's calculator sizes the cylinders, the sessions, the reagents and their price.",
          ],
          links: [{ label: "The CO2 generation station: a year of gas without refilling cylinders", page: "co2-generator-station" }],
        },
        {
          title: "How much CO2",
          points: [
            "The need depends on the water volume, the surface where the gas escapes, the plants - their amount and species, the fish that add their own, the temperature and the water's chemistry. There is no universal bubble rate; there is a level in the water to hold - about 20 - 30 mg/L for a planted tank.",
            "Too little: slow growth, small and pale new leaves, stems that stretch and then dissolve, and algae - black beard algae above all - taking the plants' place.",
            "Too much: fish gasping at the surface, shrimp leaving the water, dead fish by morning. CO2 is dosed only while the light is on and the plants use it - never at night.",
          ],
        },
        {
          title: "How the level is known",
          figure: {
            pic: "aq-co2-checkers-en",
            alt: "Three drop checkers: blue - not enough CO2, green - optimal, yellow - too much",
            caption: "Drop checkers: the reference liquid's color tells the CO2 in the water - green is about 30 mg/L",
            layout: "full",
          },
          points: [
            "A bubble counter shows the flow of gas - not how much of it dissolved.",
            "A drop checker - a reference solution of 4 °dKH whose color follows the CO2 in the water: blue too little, green about 30 mg/L, yellow too much. It reacts with an hour's delay.",
            "pH and KH - the CO2 is computed from them through a table; a probe gives the pH every second.",
            "The pH drop - the most robust way: the water's pH without added CO2 (the morning, after the night) is the baseline; a drop of about 1.0 from it means about 30 mg/L, whatever the KH. This is how the system doses by default.",
          ],
          links: [{ label: "CO2: the control modes", page: "co2" }],
        },
        {
          title: "Dissolving the gas",
          figure: {
            pic: "aq-co2-dissolving",
            alt: "Six ways of dissolving CO2: a ceramic diffuser, a bubble ladder, a bell, a glass spiral diffuser - in the tank; an inline atomizer, a counter-flow reactor - on the line",
            caption: "In the tank: a ceramic diffuser, a bubble ladder, a bell, a glass spiral diffuser. On the line: an inline atomizer, a reactor",
            layout: "full",
          },
          points: [
            "A ceramic diffuser in the tank - cheap and visible: a mist of fine bubbles. A part of them reaches the surface and leaves; with weeks and months the ceramic clogs, the bubbles grow and more gas is lost - it needs cleaning or replacing.",
            "A glass spiral diffuser - in the tank: the gas goes down a side tube, climbs a glass spiral inside a glass body and leaves through a ceramic disc at the top. The spiral shows the bubbles like a built-in counter and keeps the water from running back into the line; the disc gives the mist - and clogs like any ceramic.",
            "A bubble ladder and a bell - the gas climbs a zig-zag in the tank or collects under a cup: simple, the slowest.",
            "An inline atomizer - a ceramic disc in the filter's line, the mist dissolves on the way into the tank; it needs a higher pressure and clogs the same way.",
            "A reactor - a vessel on the line where the water flows down and the bubbles rise against it until they dissolve: practically all of the gas goes into the water, nothing to clean, but it takes some of the flow.",
            "A cyclone (vortex) reactor - the water enters tangentially and spins, holding the bubbles in the stream longer; the most efficient way, and the gas needs no fine diffusing at all.",
          ],
          text: [
            "The figures published for each method - from \"50 %\" to \"almost 100 %\" - are estimates, not measurements, and they depend on the placement and the flow more than on the device. A system that measures the pH sees the real result: how much the pH fell for the gas it dosed.",
          ],
        },
        {
          title: "The usual troubles",
          points: [
            "The dose drifts with the pressure of the gas - a generator's falling pressure, a regulator's creep.",
            "The bubble counter needs watching, the needle valve fine-tuning again and again.",
            "The pH has to be checked every day.",
            "The supply runs out without warning - and the plants get none for days.",
            "An overdose suffocates the fish.",
            "The service of the filter loses the gas already dosed and not dissolved - the tank gets less than planned, the next days more: an unstable supply, and the biotope pays for it.",
          ],
        },
        {
          title: "The CO2 system of Rasbora",
          figure: {
            pic: "co2-circulating-mode",
            alt: "The CO2 system in operation: the air separator, the injection chamber, the dosing line from the CO2 supply and the reactor",
            caption: "In operation: the gas dissolves in the reactor",
            layout: "side",
            legend: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
          },
          points: [
            "The air separator 30. Air gets into the loop - at the first fill, after the filters' service, through a seal on the suction side of the pump. In a reactor it takes the place of the water where the CO2 dissolves, and the dissolving falls - down to nothing when the air fills the chamber. The separator catches the air by gravity and its automatic vent lets it out: the gas goes up and away, the water goes on to the reactor.",
            "The injection chamber 31. The CO2 comes in at its bottom, through the check valve 38, and the water carries the bubbles on to the reactor. For faster dissolving it can have a tangential inlet at the bottom of its tube, the CO2 inlet right after it and baffles that break up the bubbles.",
            "The dosing line 33 - 38: the supply, the pressure sensor 34, the solenoid valve 35, the needle valve 36 and the optical bubble counter 37. The counter is what the usual line lacks: the system counts the bubbles and opens the valve 35 for as many as the moment needs, so the needle valve and the supply pressure stop being critical - it is enough that the bubbles rise.",
            "The reactor 32 - the water goes down along the wall, the bubbles rise against it until they disappear. A tangential inlet in its head spins the water and baffles under the head break the bubbles - the cyclone's efficiency in a counter-flow reactor.",
            "The reactor vent 39 with its solenoid valve 40. Over days, gases that do not dissolve - the water's own nitrogen and oxygen, which pass into the bubbles while the CO2 leaves them - collect at the top and push the working level down. The system opens the valve 40 every morning before the CO2 starts, when the night has dissolved the last of yesterday's CO2: what comes out is only the gas that does not belong there.",
          ],
        },
        {
          title: "Nothing lost in service",
          figure: {
            pic: "co2-stopped-mode",
            alt: "The CO2 system stopped for service: the gas held under the heads of the injection chamber and the reactor",
            caption: "Stopped for service: the gas stays in the chambers",
            layout: "side",
            legend: [30, 31, 32],
          },
          text: [
            "For service the circulation stops, the loop is closed off and drained. In a usual system the gas dosed but not yet dissolved runs back up the line and is lost - the tank misses its portion. Here the chambers 31 and 32 work as two one-way gas valves in opposite directions: the dosed CO2 stays under their heads until the circulation starts again, and the tank gets its day's dose in full.",
          ],
        },
        {
          title: "What it gives",
          points: [
            "Practically all of the dosed gas dissolves, and the air and the foreign gases are taken out automatically - the reactor keeps its efficiency for months.",
            "No diffuser to clean or replace, no consumables.",
            "Nothing lost in service - the daily dose stays the daily dose.",
            "The dose is held by what the water shows - the pH drop - and the bubbles are counted; the needle valve's setting and the supply pressure matter much less. Not zero: a bubble's size changes with the pressure, which is why the pH, not the bubble count, has the last word.",
            "The supply is watched: its pressure trend gives the days left, the owner is told before it runs out.",
            "Any gas source works - a generator, a liquid cylinder, low or high pressure.",
            "One job is left for a person: refilling the supply.",
          ],
          links: [
            { label: "CO2: the control and the protection", page: "co2" },
            { label: "How the system is built", page: "system" },
          ],
        },
      ],
    },
    {
      slug: "camera-and-nodes",
      group: "article",
      title: "The AI camera and the nodes: what connects where",
      short: "The camera that watches the plants and the fish, and the nodes the 48 positions of the scheme connect to - how to choose the set for a particular tank.",
      lead: "The probes measure the water; the camera sees what the water does to the living tank. And every device of the scheme connects to one of a few nodes on one bus - the set for a particular tank is chosen node by node, from the base up.",
      sections: [
        {
          title: "The AI camera 48",
          text: [
            "A camera node photographs the tank on a schedule and a vision model reads the photos: the size, color and condition of the plants - their stems and leaves, new growth and old - the color and behavior of the fish and the other inhabitants, algae where they start, the color of the drop checker. It is an indirect but independent check of everything else: the fertilizers, the CO2, the light and the water show in the plants long before a test shows them.",
            "The camera is a node like the others: it sends its images over MQTT, the AI Analyzer process takes them to the model and stores the result next to the image - in the tank's gallery and in the history.",
          ],
        },
        {
          title: "How the analysis stays trustworthy",
          points: [
            "Reference images with known answers - photos whose condition is known - calibrate the analysis: the model is checked against them before its judgement of the tank is trusted.",
            "The latest images with their results side by side - the trend matters more than one photo: the leaves of this week against last week's.",
            "The target image - what the tank should look like - gives the analysis its direction: not only \"what is wrong\" but \"how far from the goal\".",
            "The drop checker's color next to the pH probe's CO2 - two independent readings of one value.",
            "The scheduled reviews - Tank Health, Plant Growth - wait in the reports; the assistant explains them and proposes settings, and changes them only at the access level the owner gave it.",
          ],
        },
        {
          title: "The nodes",
          text: [
            "Every aquarium node is a small STM32 board on one CAN bus - two wires and power along the cabinet; the camera joins over the network. A node is a package of the Library: its devices have roles, and the processes find them by the role, so a node is replaced or added without touching the rest.",
          ],
          points: [
            "Aquarium Control - the base, one per tank: the water and room temperatures, the circulation pump 12 with the flow sensor 13, the heater 26, the UV 10, the air compressor 45, the level switches 24, the fresh water - the valve 20, the flow sensor 21, the supply pressure - the internal filters, the buzzer.",
            "CO2 Control: the pH probe with its temperature (in the chamber 9), the supply pressure 34, the bubble counter 37, the CO2 valve 35, status LEDs and a buzzer.",
            "Water Quality: dissolved oxygen, conductivity, NO3 and NH4 (in the chamber 9), status LEDs and a buzzer.",
            "Nutrient Dosing: five pumps 28 with their current sensing and five container levels 27, status LEDs and a buzzer.",
            "Light Control: eight main channels with their power measured and four external dimmer channels (47); the light panel - a display, buttons and a buzzer.",
            "The AI camera 48 - over MQTT.",
            "The scheme's newest positions - the floor leak sensor 25, the reactor vent valve 40, the rain valve or pump 43 - take free channels of these nodes; they are part of the design, the nodes' next revisions name them.",
          ],
        },
        {
          title: "Choosing the set for a tank",
          text: ["Start from the tank itself: who lives in it and what these animals and plants depend on. Then add what your goal asks for. Below are six common types of freshwater tank and a table of what each one needs."],
          partsGrid: "plain",
          parts: [
            { title: "A community tank", text: ["Peaceful fish and a few undemanding plants. It needs a steady temperature, a working filter and regular water changes - the base node covers all three. Start here if you have not decided yet what the tank will become."] },
            { title: "Plants without CO2", text: ["It grows slowly and forgives a missed water change. The base node, moderate light with a short day and a small dose of fertilizers are enough. Do not add strong light without CO2: it feeds the algae, not the plants."] },
            { title: "A planted tank with CO2", text: ["Fast growth rests on light, CO2 and fertilizers together. Strengthen only one of them and the algae win. So take all three nodes at once, a flow that reaches every corner, and aeration at night, when the plants use oxygen themselves."] },
            { title: "Discus", text: ["Fish of warm and very clean water: 28-30 °C. Care sheets advise changing up to half of the water a week, and the system splits that into small daily portions, warmed by the same heater. Warm water holds less oxygen, so aeration is a must, and the NO3 trend shows whether the changes are enough."] },
            { title: "Malawi cichlids", text: ["The tank is densely stocked, so filtration and oxygen come first: take the pump and the biofilter with a margin and keep the aeration on. The water has to be hard and alkaline. Coral sand keeps it so, and the pH and conductivity probes show that it stays the same."] },
            { title: "Shrimp", text: ["Stability matters more than an exact figure. The main probe is conductivity: it shows how much salt the water holds. Add fresh water in small portions, for soft-water species - reverse osmosis water with minerals. Put a sponge on the intake so that it does not draw in the young, and avoid medicines with copper."] },
          ],
          matrix: {
            caption: "What each type of tank needs",
            levels: ["not needed", "worth adding", "needed"],
            head: ["Community", "Plants, no CO2", "Plants, CO2", "Discus", "Malawi", "Shrimp"],
            rows: [
              { label: "Aquarium Control: the base", cells: [2, 2, 2, 2, 2, 2] },
              { label: "Leak sensor (25)", cells: [2, 2, 2, 2, 2, 2] },
              { label: "Light Control", cells: [0, 1, 2, 1, 0, 0] },
              { label: "CO2 Control", cells: [0, 0, 2, 0, 0, 0] },
              { label: "Nutrient Dosing", cells: [0, 1, 2, 0, 0, 0] },
              { label: "Water Quality", cells: [0, 0, 1, 1, 1, 2] },
              { label: "Aeration (45, 46)", cells: [0, 0, 1, 2, 2, 1] },
              { label: "UV sterilizer (10)", cells: [0, 0, 1, 1, 1, 0] },
              { label: "AI camera (48)", cells: [0, 1, 1, 1, 1, 1] },
            ],
            note: "The scheme is for fresh water. A marine tank also needs a skimmer, salinity control and automatic top-off.",
          },
        },
        {
          title: "What to add for your goal",
          text: ["The same tank is set up differently by a person who travels and by one who prepares it for a contest."],
          partsGrid: "plain",
          parts: [
            { title: "Less routine", text: ["The automatic water change (16-25) and the flow sensor (13), which shows a clogging filter in time. With plants, dosing as well."] },
            { title: "Frequent trips", text: ["Supplies counted in days, the leak sensor (25), messages to your phone and a small UPS for the controller."] },
            { title: "Fast growth and aquascaping", text: ["CO2, light set by Wh per day, daily fertilizers, and an AI camera with a picture of the tank you are aiming for."] },
            { title: "Breeding and delicate species", text: ["Water Quality, small daily water changes and a second thermostat on the heater. A camera helps to notice a change in behaviour."] },
            { title: "To understand what happens in the tank", text: ["Probes and a camera together: one measures the water, the other sees what the water does. The history shows the link between them, and the assistant explains it."] },
            { title: "A modest budget", text: ["The base node first, the rest later, one at a time. An existing light with a dimmer input can stay."] },
          ],
          links: [{ label: "An aquarium that runs itself for a year", page: "autonomy" }],
        },
        {
          title: "In what order to add the nodes",
          steps: [
            "Aquarium Control - always: the temperature, the flow, the heater, the level, the water change. A tank without an external loop is a valid profile too - the pump and its meter are then simply absent.",
            "CO2 Control - for a planted tank with CO2; without CO2 the pH probe can still go into the base's chamber through Water Quality.",
            "Nutrient Dosing - when the fertilizers are dosed every day, which a planted tank needs.",
            "Water Quality - for the oxygen and the nutrients' trend; each probe is optional.",
            "Light Control - for the light by Wh per day; an existing light with a dimmer input joins through its external channels.",
            "The AI camera - the last and the most interesting step: the eyes on the result.",
          ],
          text: [
            "Every node can be started virtual - simulated by the system - and switched to the real board when it is built: the control, the rules and the panels are tuned before the hardware exists.",
          ],
          links: [
            { label: "How the system is built", page: "system" },
            { label: "Safety and signaling", page: "safety" },
          ],
        },
      ],
    },
  ],
  extra: {
    "water-quality": [
      {
        title: "The probe chamber",
        figure: {
          pic: "aq-probe-chamber",
          alt: "The probe chamber on the main line: probes screwed in from the top with their cables, an automatic air vent",
          caption: "The probe chamber 9: the water in and out through its base, the probes from the top, the air vent",
          layout: "side",
        },
        text: [
          "The probes do not hang in the tank: they sit in the probe chamber 9 on the loop - a wide vessel where the flow slows down, with ports for the probes screwed in from the top and an automatic air vent that lets the air out and closes on the water inside. A probe comes out for cleaning and calibration without a tool and without touching the tank.",
          "Where the chamber stands is the point: after the mechanical filter, so the probes stay clean longer, and before everything that changes the water - the UV, the bacteria of the biofilter, the heater, the fertilizers, the CO2. The probes read the tank's water, not the water the loop has just treated. The main line passes through the chamber's base - the water comes in and goes out at the bottom - and the chamber is tall, so the probes end well above that: round the sensors the flow slows down, and heavy dirt goes on along the line instead of settling round the probes.",
        ],
      },
      {
        title: "Which probes",
        points: [
          "pH - a glass electrode: the base of the CO2 control. It ages - the slope falls month by month - so it is calibrated with two buffers (7.00 and 4.01) and replaced after a year or two.",
          "Temperature - for the heater and for the pH and EC readings, which depend on it.",
          "EC / TDS - two graphite or steel electrodes: robust and stable, it shows the total of the dissolved salts - how the fertilizers and the water changes move the water.",
          "Dissolved oxygen - galvanic or optical. A galvanic probe consumes its anode and electrolyte even when idle, needs water moving past it - the chamber gives it - and drifts; an optical (luminescent) one costs more, drifts little, needs no flow and only a new cap now and then.",
          "NO3 and NH4 - ion-selective electrodes: they show the trend well and the absolute value less so. They drift faster than pH, and other ions interfere - potassium, which a planted tank doses every day, shifts the ammonium reading. So they are calibrated more often and checked against drop tests.",
          "What stays with the tests: KH, GH, PO4, Fe. KH matters most - the CO2 control turns a CO2 target in mg/L into a pH target through it.",
        ],
      },
      {
        title: "Probes in one water",
        text: [
          "Water conducts, so every probe, pump and heater in it shares one electrical path. A small voltage from a neighbour shifts a pH reading by tenths - the classic \"the pH jumps when the pump starts\". Two remedies work together: each probe's circuit galvanically isolated on the node, and the sensitive probes moved apart into separate chambers - which is why the scheme has two chambers 9.",
        ],
      },
      {
        title: "Is the probe right?",
        points: [
          "A guided calibration with reference solutions, every step waiting for a stable reading.",
          "Every manual test compared with its probe - a difference beyond the tolerance asks for a calibration.",
          "The drop checker on the AI camera's photos - an independent CO2 reading next to the pH probe's.",
          "For the value the control depends on most - pH - a second probe in another chamber is the cheapest insurance: two probes that disagree are a message, not a dead tank.",
        ],
        links: [
          { label: "Calibrating the probes", page: "calibration-probes" },
          { label: "Cross-checks with external instruments", page: "calibration-cross-checks" },
        ],
      },
    ],
    filtration: [
      {
        title: "The filters on the scheme",
        figure: {
          pic: "filtration",
          alt: "The filtration scheme: the UV sterilizer, the biological filter, the pump, the flow sensor and the upflow filter with its bypass",
          caption: "The filtration: UV, the biofilter, the pump, the upflow filter on its bypass",
          layout: "full",
          legend: [10, 11, 12, 13, 14, 15],
        },
        text: [
          "The water reaches the filters already free of coarse dirt (the mechanical filter 4) and already measured (the probe chamber 9). The UV 10 comes before the biofilter 11, which takes up what the UV leaves; the pump 12 stands after the biofilter, which keeps it clean; the upflow filter 14 hangs on a bypass after the pump, switched in and out by the valve 15.",
        ],
      },
      {
        title: "The biological filter",
        text: [
          "The biofilter is the tank's kidney: bacteria on its media turn the ammonia of fish and decay into nitrate. It needs surface for the bacteria, oxygen with the flow and time - a filter too small for its tank clogs, slows the flow and finally stops the whole loop. Sized right, it settles at a stable level after a while and hardly needs cleaning; if the flow does drop, the backwash valve 6 restores its throughput in seconds.",
          "The media in layers: a coarse sponge first, then porous ceramic or sintered glass - the bacteria's home - and nothing fine at the end. Polyester floss polishes the water beautifully, but it is the layer that clogs first and stops the flow; in a loop that runs for months it is better left out, the fine dirt is the mechanical filter's and the upflow filter's job.",
        ],
        calc: "bio",
      },
      {
        title: "The upflow filter: sand or a moving bed",
        figure: {
          pic: "upflow-fills",
          alt: "Two upflow filters: one with fluidized sand, one with a moving bed of plastic carriers",
          caption: "Left - fluidized sand, right - a moving bed",
          layout: "side",
          legend: [14, 15],
        },
        text: [
          "The upflow filter 14 is a housing where the water goes down a central tube and rises through the media. The flow lifts the media and keeps it moving - nothing packs, nothing clogs. Two fillings work in it, both biological:",
        ],
        points: [
          "Fluidized sand. The water keeps fine sand in suspension, \"boiling\" in the housing. Sand has the largest surface per liter of any media - a small housing does the work of a big canister. Its weakness is a stop: without the flow the sand settles, packs, and starts again reluctantly - the housing needs a pump strong enough for it and a biofilter that never clogs in front of it.",
          "A moving bed (K1-type plastic carriers). The carriers float and tumble in the rising water, the bacteria grow on their sheltered inner surfaces. Less surface than sand, but nothing to pack: the bed forgives a stopped pump and restarts at once.",
        ],
      },
      {
        title: "Why it is usually off in a planted tank",
        text: [
          "A filter this efficient is a competitor of the plants: its bacteria take the ammonium the plants would take themselves. So in a planted tank it stands on the bypass 15 most of the time and comes in for a purpose - a bacterial bloom, cloudy water, a tank with few plants, a new tank that needs its bacteria fast. The valve is turned by hand; the system is told the pack is in line and uses the flow curve of that path.",
        ],
      },
    ],
    uv: [
      {
        title: "Why it is mostly off in a planted tank",
        text: [
          "The UV 10 stands on the loop before the biofilter 11: it kills free-floating algae and bacteria, and the biofilter takes up what is left of them. In a planted tank it runs only for a purpose - a green-water bloom, a bacterial bloom - or briefly as a prevention. The reason is the fertilizers: UV light breaks the iron chelates (EDTA, and to a lesser degree DTPA) that keep iron available to the plants, and the freed iron falls out of the water. A UV that runs all day doses iron into the drain.",
        ],
      },
    ],
    circulation: [
      {
        title: "Choosing the pump",
        points: [
          "A DC pump with PWM control - the system holds the flow steplessly instead of switching a fixed speed; an AC pump works too, only on or off.",
          "The pump stands after the filters, which keep it clean, and before the upflow filter, the heater and the reactor, whose resistance it pushes against.",
          "The head matters more than the free-flow figure on the box: at the loop's real resistance a pump gives a fraction of it. The flow calibration measures exactly that - the real curve of this pump in this loop.",
        ],
        calc: "pump",
      },
      {
        title: "The flow sensor",
        text: [
          "The flow sensor 13 right after the pump sees the loop's state: impeller sensors are cheap and dirt slowly slows them; ultrasonic ones have nothing in the water and need no service. The flow is also a safety signal: no flow - no heating, no CO2, no UV. A heater in still water overheats its own housing, and CO2 in still water stays as gas.",
        ],
      },
    ],
    heating: [
      {
        title: "On the scheme",
        text: [
          "The inline heater 26 sits on the loop after the fresh water 23 joins it: one heater warms the tank's water and the fresh water that tops it up, so the daily change never brings cold water into the tank. The flow sensor 13 is its interlock - without flow the heater is off.",
        ],
        links: [{ label: "How the system is built", page: "system" }],
      },
    ],
    "water-change": [
      {
        title: "Fresh water on the scheme",
        figure: {
          pic: "water-receive",
          alt: "The fresh water scheme: the mains inlet, the shut-off valve, the meter, three filters, the manual and automatic valves, the flow sensor and the check valve",
          caption: "Fresh water: from the mains to the loop",
          layout: "full",
          legend: [16, 17, 22, 18, 19, 20, 21, 23],
        },
        points: [
          "The manual valve 19 fills an empty tank and allows a manual change.",
          "The automatic valve 20 gives the daily doses on the system's command.",
          "The flow sensor 21 counts every liter that goes in, through either valve.",
          "The water meter 22 (optional) checks the sensor 21 - a calibration without any extra equipment - and keeps an eye on the consumption.",
          "The check valve 23 stops the loop's water from going back into the mains when the supply pressure drops below the loop's.",
          "The fresh water joins after the biofilter - water of another temperature and chemistry upsets its bacteria - and before the heater, which warms it.",
        ],
      },
      {
        title: "Where the fresh water comes from",
        points: [
          "Prepared in advance - tap water aged in containers or a mix: full control, and the most handwork and space.",
          "Straight from the tap - the cheapest; chlorine and chloramine go into the tank with it.",
          "Reverse osmosis - the purest water, but it needs remineralizing, wastes water, needs its membrane and prefilters watched - the most demanding option.",
          "A softener - takes the hardness away; its resin needs salt and regeneration.",
          "Cartridge filters - the choice here: three cartridges (mesh, pleated, carbon) take out the dirt, the rust, the chlorine and the taste. Not perfect water, but much better than the tap, with almost no work - the cartridges are counted in liters and the system says when one is due.",
        ],
      },
      {
        title: "Chloramine and a conditioner by the liter",
        text: [
          "Many water utilities add chloramine instead of chlorine - it lasts longer in the pipes. Ordinary activated carbon takes chlorine out quickly but chloramine poorly; catalytic carbon in the last cartridge, with a slow flow through it, does much better.",
          "The automated answer costs almost nothing: one channel of the dosing pumps 28 doses a water conditioner, and the dose follows the liters the flow sensor 21 counted. Every dose of fresh water gets its exact share of conditioner, however small or big the change was.",
        ],
      },
    ],
    safety: [
      {
        title: "Water where it does not belong",
        points: [
          "The level sensor 24 in the tank: a rising level means a blocked drain - the fresh water stops at once and an alarm sounds.",
          "The floor leak sensor 25 at the lowest point under the cabinet: a leaking joint, a cracked housing, a hose off - the level sensor never sees those. The fresh water stops, the person is called.",
        ],
      },
      {
        title: "When the power goes",
        text: [
          "A power cut stops the pump, and with it the flow-dependent services; the valves close by their springs - the fresh water and the CO2 are normally closed. When the power returns, every service starts from its saved state, a dose interrupted is counted by the meter and closed, never continued blind. A small UPS for the controller and the nodes keeps the history and the alarms alive through the cut; the pump and the heater need a bigger one, sized for the hours the tank must survive.",
        ],
      },
    ],
    fertilizers: [
      {
        title: "On the scheme",
        figure: {
          pic: "nutrients",
          alt: "The fertilizer dosing scheme: five containers with level sensors, five dosing pumps, five separate injection ports",
          caption: "Five containers, five pumps, five ports",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Each fertilizer has its container 27 with a level sensor and a tube to the bottom, its own pump 28 and its own injection port 29 on the main line. Separate ports matter: concentrated fertilizers that meet in one tube react with each other before the water dilutes them - iron with phosphate is the classic case. Each joins the flow on its own and dissolves before it meets the others.",
          "The ports join the line from the top and after the heater. The dose time is best set away from the water change - otherwise part of a dose leaves through the skimmer before the plants take it.",
          "Dosing is the one service whose failure can poison the tank, so it is watched three ways: a relay per pump, the current of each pump - a relay stuck closed shows at once - and the container's level against the dispensed ml.",
        ],
      },
      {
        title: "The level sensor",
        figure: {
          pic: "aq-level-sensor",
          alt: "A fertilizer container cut open: a float level sensor on a steel rod, the pump's tube to the bottom",
          caption: "A float on a rod and the pump's tube to the bottom",
          layout: "side",
        },
        text: [
          "Each container holds a float sensor: a float with a magnet slides along a steel rod, and the switches and resistors inside the rod turn its height into a resistance - from about 0 to 190 ohms over the rod's length. The steps are not even and the container is not a cylinder, so the system never trusts a formula: a calibration pours a known volume in step by step and stores the container's own table, read later in ml.",
          "The pump's tube goes to the bottom beside the rod - the container empties completely, and the level is known all the way down.",
        ],
        links: [{ label: "Calibrating the container levels", page: "calibration-bottles" }],
      },
    ],
    co2: [
      {
        title: "The whole CO2 chain",
        text: ["The sources, how much CO2 a tank needs and how to tell, the ways of dissolving it, and the CO2 system of the scheme - the air separator, the injection chamber, the reactor that vents itself and keeps the dosed gas through a service."],
        links: [{ label: "CO2 for a planted tank: sources, dosing, dissolving", page: "co2-system" }],
      },
    ],
    light: [
      {
        title: "Why this light is different",
        points: [
          "The day's light is set as energy - Wh per day - and kept exactly whatever the template, the curve, the season or the fixture. No other aquarium light the author knows does it, and it is what lets the light be dosed like a fertilizer - by hand or by the AI - without any calibration.",
          "Any LED fixture: the controller holds each channel's set power with feedback, whatever the LEDs' power and efficiency. Two conditions only - the LEDs' voltage within the controller's supply, and enough power in the fixture for the tank's light.",
          "No channel calibration - out of the box only each channel's maximum power is entered.",
          "Constant current to the LEDs - no flicker in the eye or on a camera.",
          "Plant channels with a spectrum for growth, a siesta - a break in the day against the algae - and the seasons: day, week, month and year profiles.",
          "A thunderstorm: lightning templates with the flash colors; the light's template gives a storm random flashes - NE sends the node a flash's length and brightness, and the node's firmware plays a sequence as close to natural lightning as the LEDs can.",
          "A clear interface for the whole configuration, remote access to it.",
        ],
        links: [
          { label: "Light templates: spectra, curves, seasons", page: "light-templates" },
          { label: "Siesta: a light day with a break", page: "siesta" },
          { label: "Rain instead of an air pump - and lightning", page: "rain" },
          { label: "Wh a day: the light as a dose", to: "/solutions/aquarium/light-dose/" },
          { label: "For light makers: the same inside your product", to: "/solutions/aquarium/for-makers/" },
        ],
      },
    ],
    aeration: [
      {
        title: "Rain and air on the scheme",
        points: [
          "The rain bar 44 over the water, fed from the return line by the valve or pump 43 - drops break the surface and bring oxygen in, the way a rain does.",
          "A valve has one speed; a pump with a variable speed gives a drizzle or a downpour - but in this scheme it stands after the circulation pump, under pressure, so without a valve it would let the water through even when stopped.",
          "The air compressor 45 with the bottom diffuser 46 - the reserve: when the rain is not enough, or a tank has no rain at all.",
          "By day the plants give the oxygen and strong aeration would blow the CO2 out of the water; at night the CO2 is not needed and the oxygen is - so the aeration's place is the night.",
        ],
        links: [{ label: "Rain instead of an air pump", page: "rain" }],
      },
    ],
  },
};
