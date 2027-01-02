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
      short: "How water leaves the tank and comes back: two openings, a level that keeps itself, a backwash in 15 seconds and a loop without air locks.",
      lead: "Everything else depends on how the water leaves the tank and comes back. A few simple decisions, and the level keeps itself, the biofilter is washed in 15 seconds, and no air stays in the pipes after service.",
      sections: [
        {
          title: "Intake and drain",
          figure: {
            pic: "water-release",
            alt: "The intake and drain scheme: the bottom intake, the surface skimmer, the mechanical filter and the drain valves",
            caption: "The intake and the drain. The numbers are those of the system's full scheme",
            layout: "side",
            legend: [1, 4, 5, 6, 7, 8],
          },
          text: [
            "Water leaves the tank through two openings, and each has its own job.",
            "The bottom intake 1 feeds the loop where the water is cleaned and heated. Its mesh is too fine for your fish and shrimp to get through.",
            "The surface skimmer 7 is the overflow. Whatever rises above its edge runs into the drain manifold 8 and on to the sewer.",
            "Right after the intake stands the mechanical filter 4. It catches the coarse and middle-sized dirt before it reaches the probes and the pump. At its bottom is the valve 5. Open it for a few seconds and the filter flushes itself. Leave it open and the whole tank drains through it, without a hose or a bucket.",
          ],
        },
        {
          title: "A level that cannot drift",
          text: [
            "Nobody regulates the water level: the edge of the overflow 7 sets it. As much fresh water as comes in runs out over the edge, taking the surface film and leftover food along. So a water change is always exact: it is enough to count the liters coming in.",
            "The overflow also takes water that was just treated. Dose the fertilizers at another time, or part of the dose goes down the drain before the plants get it.",
            "Two sensors guard against accidents:",
          ],
          points: [
            "The level sensor 24 sees the water rising: the overflow or the drain is blocked. The system shuts the fresh water at once.",
            "The leak sensor 25 lies on the floor under the cabinet. It notices what can't be seen in the tank: a leaking joint, a cracked filter, a hose that slipped off.",
          ],
        },
        {
          title: "Three ways through the glass",
          points: [
            "Through the bottom. The pipe is hidden, and nothing is more reliable. The glass is drilled when the tank is made.",
            "Through the side wall at the height of the level. Just as reliable, but the pipe shows from the side.",
            "Over the rim with a siphon - a bent pipe full of water. No drilling, but a single air bubble breaks the flow: the drain stops while fresh water keeps coming. Without the level sensor 24 it floods the room; with it the system shuts the water and raises an alarm. Use a siphon only where the glass can't be drilled.",
          ],
        },
        {
          title: "Backwash in fifteen seconds",
          text: ["Sludge builds up in a biofilter, and water gets through it less and less. Usually it is enough to send the water backwards for a moment, without opening the filter:"],
          steps: [
            "Stop the pump 12.",
            "Close the intake valve 2.",
            "Open the backwash valve 6 for 10-15 seconds. The tank's water runs through the filter the other way, lifts the sludge and carries it to the drain.",
            "Close 6, open 2, start the pump.",
          ],
          points: [
            "Only a few liters are lost, and the next water change brings them back.",
            "The valve 6 sits at the lowest point of the pipe, so the sediment from there leaves together with the sludge.",
            "The clogging chart shows whether it helped - the same chart that told you to wash the filter.",
          ],
        },
        {
          title: "Plumbing rules",
          points: [
            "Branches join the pipe from above: the probes 9, the fresh water 23, the fertilizers 29. Dirt is heavier than water and travels along the bottom, so it stays out of the valves and sensors. Only the drain 6 joins from below.",
            "Water fills the loop from the bottom up and pushes the air out: into the tank and through the automatic vents at the high points (9, 30, 39). There are no air locks - the ones that make an external filter so hard to start after a cleaning.",
            "For service, the valves 2 and 41 cut the loop off from the tank, and the vent 3 lets air in so that the water runs out. It stays only in the filter housings.",
            "There is a union on both sides of every device. Any of them comes out without draining the tank.",
            "Every valve and elbow takes a little of the flow. The system doesn't guess how much: the calibration measures your real loop, separately for each way through the filters.",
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
            "In a pipe that is too thin the water is noisy, and the pump spends its strength on friction. One that is too thick costs more, and the water moves so slowly that dirt settles.",
            "The right diameter depends on the flow your tank needs and on the length of the loop. Enter your numbers:",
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
      short: "The camera watches the plants and the fish, the nodes run the equipment. What each node does and how to choose the set for your tank.",
      lead: "The probes measure the water; the camera sees how the plants and the fish are doing in it. All the other equipment connects to a few small boards - the nodes. You can start with one and add the rest when you need them.",
      sections: [
        {
          title: "The AI camera 48",
          text: [
            "The camera photographs the tank on a schedule, and the AI studies the photos. It sees whether the plants grow, what color the leaves are, how the fish behave, where algae begin and what color the drop checker - the CO2 indicator - has turned.",
            "It is an independent check of everything else. When the plants lack fertilizer, CO2 or light, their leaves show it long before a test does.",
            "The photos go over MQTT to the AI Analyzer process. It passes them to the model and keeps the answer next to the photo - in the tank's gallery and in the history.",
          ],
        },
        {
          title: "How the analysis stays trustworthy",
          points: [
            "An exam first. The model is checked on photos whose answers are already known, and only then trusted with your tank.",
            "A comparison, not one photo. This week's leaves are put next to last week's.",
            "There is a goal. You show what the tank should become, and the AI says not only what is wrong but how far there is to go.",
            "A second witness. The drop checker's color is compared with the CO2 worked out from the pH probe.",
            "The last word is yours. The Tank Health and Plant Growth reports come on a schedule; the assistant explains them and proposes changes. By itself it changes only what you have given it permission for.",
          ],
        },
        {
          title: "The nodes",
          text: [
            "A node is a small STM32 board that stands next to the equipment. All the nodes share one CAN bus: two wires and power along the cabinet. The camera joins over the network.",
            "Every node is a package from the Library. The processes look not for a board but for a role: \"pump\", \"level sensor\". So a node can be replaced or added without redoing the rest. The numbers are positions on the system's full scheme.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "Aquarium Control - the base", text: ["One per tank. The water and room temperatures, the pump 12 with the flow sensor 13, the heater 26, the UV 10, the air compressor 45, the level sensors 24, the leak sensor 25, the internal filters. Fresh water: the valve 20, the flow sensor 21, the pressure."] },
            { title: "CO2 Control", text: ["The pH probe with its temperature (in the chamber 9), the supply pressure 34, the bubble counter 37, the CO2 valve 35."] },
            { title: "Water Quality", text: ["Dissolved oxygen, conductivity, NO3 and NH4 - all the probes in the chamber 9."] },
            { title: "Nutrient Dosing", text: ["Five pumps 28 with their current checked, and the level sensors of five containers 27."] },
            { title: "Light Control", text: ["Eight main channels with their power measured and four external dimmer channels 47. With it comes the light panel: a display and buttons."] },
            { title: "The AI camera 48", text: ["A node of its own: it sends photos over the network by MQTT."] },
          ],
          points: [
            "Every node has a buzzer, and three of them have status LEDs too: you learn about a problem without a screen.",
            "The leak sensor 25 has an input of its own on the base node. The reactor's vent valve 40 and the rain 43 take free channels for now: they get roles of their own in the next versions of the boards.",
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
          text: ["The same tank is set up differently by a person who travels and by one who prepares it for a contest. Here are six common goals and what is worth adding first for each."],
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
          text: [
            "The board isn't ready yet? Start the node as a virtual one: the system simulates it together with its devices. You tune the control, the rules and the panels, and then switch it to the real board.",
          ],
          steps: [
            "Aquarium Control - always. Temperature, flow, heater, level, water change. Without an external loop the pump and its sensor are simply left out.",
            "CO2 Control - if the plants get CO2. Without CO2 the pH probe can connect to Water Quality.",
            "Nutrient Dosing - if you fertilize every day. A planted tank needs it.",
            "Water Quality - to follow the oxygen and the nutrients. Each probe is optional.",
            "Light Control - to count the light in Wh per day. Your own light will do as well if it has a dimmer input.",
            "The AI camera - the last and the most interesting step: the system begins to see the result.",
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
    heating: [
      {
        title: "On the scheme",
        text: [
          "The inline heater 26 sits on the loop after the fresh water 23 joins it: one heater warms the tank's water and the fresh water that tops it up, so the daily change never brings cold water into the tank. The flow sensor 13 is its interlock - without flow the heater is off.",
        ],
        links: [{ label: "How the system is built", page: "system" }],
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
          "A thunderstorm: lightning templates with the flash colors; the light's template gives a storm random flashes - Rasbora sends the node a flash's length and brightness, and the node's firmware plays a sequence as close to natural lightning as the LEDs can.",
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
