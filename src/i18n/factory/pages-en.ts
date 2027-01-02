// The Factory section's pages - English (2026-11-19).
import type { FactoryContent } from "./types";

export const pages: FactoryContent = {
  overview: {
    title: "Factory: a metal shop with an anodizing line",
    description:
      "A small metal shop run by Rasbora from the bar stock to the pallet: the saw, the CNC, an anodizing line with an automatic hoist, the chemistry and the wastewater, the oven, QC. Live in the demo, with the economics of its automation.",
    eyebrow: "Solutions",
    lead: "A small shop makes aluminium parts from the bar to the pallet. It cuts the blanks, machines them on CNC, anodizes them on a line with an automatic hoist, dries them, checks the coating and packs them. The line runs round the clock, the CNC on two shifts - over a thousand parts a day. Rasbora runs the whole shop, and the demo shows it live.",
    toc: { route: "The shop", live: "Live", pages: "Automation and economics" },
    route: {
      eyebrow: "The shop",
      title: "Seven zones and one part's route",
      lead: "A part goes through the first five zones in this order; the other two keep the line going.",
      zones: [
        { title: "Blanks and saw", text: "The bar stock's rack - the alloy, the size, the metres left - and a band saw. It cuts the blanks for the machine that needs them first." },
        { title: "CNC machining", text: "Two machining centres. Their state (running, setup, waiting, tool change), the parts counted, the OEE of each shift, the electricity." },
        {
          title: "Anodizing line",
          text: "Eight baths: degrease, rinse, etch, rinse, anodize, rinse, dye, seal. The hoist above them carries the bars of parts from bath to bath by the recipe; the rectifier feeds the anodize bath, the chiller keeps it at 20 °C.",
        },
        { title: "Drying oven", text: "Takes the bars from the line, dries them by time and temperature and hands the batches to QC." },
        { title: "QC and packing", text: "A sample's coating thickness, the parts passed and rejected, the pallets." },
        {
          title: "Chemistry and wastewater",
          text: "The concentrates' tanks feed the baths through dosing pumps. The rinses' water goes through neutralization, a settler and a filter press before the drain.",
        },
        { title: "Utilities", text: "The compressed air, the process chiller, the demineralized water for the rinses." },
      ],
      batch: "Through it all runs the batch: from the cut to the pallet you see where it is, what is happening to it, when it will be ready and how much electricity it took.",
      picAlt: "The metal shop from above: the blanks and the saw, two CNC machines, the anodizing line with its hoist, the chemistry and the wastewater, the utilities, the oven, QC and packing",
    },
    live: {
      eyebrow: "Live",
      title: "The shop runs in the demo",
      text: [
        "The demo's shop is a simulation of a real one. The hoist lifts a bar out of a bath, lets it drip, carries it and lowers it into the next one; over each bar a timer counts its step down. The CNC doors rise for a setup, the head works behind the glass; the saw feeds the bar and cuts; the chemistry's pumps run when a bath needs them.",
        "A guest sees the shop the way the shift's foreman does: the plan, each zone's popup with its figures and charts, the batches in work, the warnings.",
      ],
      demo: "Open the shop in the demo",
    },
    pages: {
      eyebrow: "In detail",
      title: "What is automated - and what it is worth",
      automation: { title: "What is automated and how", text: "Zone by zone: what a person did by hand, what Rasbora does now and with which parts, what stays with people." },
      economics: {
        title: "The economics of the automation",
        text: "The hours freed and their money from the employer's side, the investment and its payback - with a calculator for your own shop.",
      },
    },
  },
  automation: {
    title: "Factory: what is automated and how",
    description: "A guide to automating a metal shop with an anodizing line: how to approach it, how people and the automation work as one line, what changes in each zone, how it is rolled out - on Rasbora.",
    lead: "A guide to moving a shop from manual work to automation: how to approach it, how people and the automation work as one line, what changes in each zone, and how it is rolled out. Everything here is built on the platform's own parts - nodes with their devices, processes that run the models and switch the outputs, action panels, warnings, the history.",
    labels: { before: "By hand", now: "With Rasbora", how: "With what", handover: "Where the person and the automation meet", people: "Stays with people" },
    toc: { approach: "How to approach it", together: "People and automation", zones: "Zone by zone", rollout: "How it is rolled out", faq: "Questions" },
    approach: {
      title: "How to approach automation",
      lead: "Not with the hardware. A shop is automated well when it is clear first what the work is, which part of it a machine does better and where the machine and the person hand the work over.",
      steps: [
        {
          title: "1. Describe the process",
          text: "Walk it with the people who do it: every operation, its time, who does it, how often, what waits for what. The demo shop was laid out this way - seven zones along one part's route, from the bar stock to the pallet.",
        },
        {
          title: "2. Split the work",
          text: "To the automation - what repeats by the clock and can be measured: carrying the bars from bath to bath by the recipe, the baths' temperatures and chemistry, the records. To people - what needs hands and judgement: hanging the parts on the bar from the tray is too varied to automate at a sensible price, so it stays with a person; so do the titration, the first part and the decision on a deviation.",
        },
        {
          title: "3. Design the handover",
          text: "Where the person and the machine meet, decide who waits for whom and how each tells the other that its step is done. Without this the automation stands still waiting, or a person stands beside it just in case.",
        },
        {
          title: "4. Measure and improve",
          text: "Count the time in each state, for the machines and for the people: working, waiting, walking. Find the bottleneck and its losses. Rasbora counts this from the first day - the shop's efficiency and utilisation popups show it.",
        },
      ],
    },
    together: {
      title: "People and automation - one line",
      lead: "The automation and the people make one line only if each knows when the other has finished. Four simple rules carry it:",
      rules: [
        { title: "The machine waits for the person", text: "The hoist does not take a bar from the load tray until the parts are hung, and never lowers a bar into a tray that is still occupied." },
        { title: "The person says \"done\"", text: "A green button at each post: the bar hung, the parts taken off, the oven's door closed, the blank clamped. The automation goes on only then." },
        { title: "The machine calls the person", text: "A lamp on the unit blinks yellow when a step waits for a person and red when something is wrong. The person comes when needed, not on a schedule." },
        { title: "Anyone can stop it", text: "A red button stops the unit at once. The warning stays until a person releases it with the green one." },
      ],
      named:
        "None of this is new. Toyota calls it jidoka - \"automation with a human touch\": a machine stops at an abnormality instead of making scrap, and people respond to the abnormalities instead of watching the machines. The lamp that calls is the andon. The tray that refuses a second bar is a poka-yoke - a guard against a mistake. Rasbora gives them the platform's parts: the buttons and lamps of the action panels, the processes that wait for them, the warnings and the history of every press.",
      result: "What it gives: nobody stands by the line just in case, nobody runs to every step. The automated line calls its worker twice a bar - to hang the parts and to take them off - instead of nine times.",
    },
    zonesTitle: "Zone by zone",
    rollout: {
      title: "How it is rolled out",
      lead: "In steps, each of them useful by itself - the shop never stops for a big switch-over.",
      steps: [
        { title: "Audit - one or two weeks", text: "The process walked and timed, the zones and their operations listed, the economics counted with the shop's own figures (the calculator on the economics page)." },
        { title: "Measure first", text: "Sensors and meters into Rasbora - the history and the warnings, no control yet. The shop sees where its time and energy go, and the people get used to the panel." },
        { title: "A pilot zone", text: "The zone with the most hours by hand - here the line: the hoist, the baths, the buttons and lamps. Its manual mode stays as a way back." },
        { title: "The other zones", text: "One by one. Each next zone is cheaper: the server, the platform and the panel are already there." },
        { title: "Analyse and adjust", text: "The efficiency, the utilisation, the bottleneck that has moved. The recipes, the times and the people's rounds are tuned on the data, not on feelings." },
      ],
      risksTitle: "What to watch",
      risks: [
        "The boundary: automate what repeats, not what is rare - a step done twice a month is cheaper by hand.",
        "The people: involve them from the audit, they know where the time goes. The training takes days, not weeks - the panel shows what the line is doing.",
        "A way back: the manual mode and the red button stay. The line must run without the automation, if slower.",
        "The refit's downtime: plan it into a holiday or a weekend - the calculator does not count it.",
      ],
    },
    faq: {
      title: "Questions a shop asks",
      items: [
        { q: "Does it replace people?", a: "No. It takes the carrying, the timing and the writing; the people move to the work a machine will not do. The shop gets more done with the same people - the economics page counts it." },
        { q: "Can the old line stay?", a: "Usually yes. The baths stay; they get temperature and level sensors, the hoist gets a drive and a position encoder, the rectifier an interface. This is a refit, not a new line." },
        {
          q: "What if the network or the server fails?",
          a: "Rasbora runs on site, not in a cloud - the shop does not depend on the internet. A node falls back to a safe state when its server goes silent: the control node, for one, runs its fan at full speed and calls with its buzzer. The red buttons and the manual mode work without the server, and the history shows afterwards what happened.",
        },
        { q: "How long does the line stop for the refit?", a: "The sensors take a day or two a line. The hoist's automation is the long part - plan about a week, best in a planned shutdown." },
        { q: "Where to start?", a: "With the measurements: the zone with the most hours by hand and a few weeks of data before any decision. The calculator gives the order of the figures." },
        {
          q: "Why not automate the hanging too?",
          a: "Robots for racking exist, but for small batches of varied parts their payback stretches to 10-15 years (Products Finishing). The line pays back now; the racking will, when the batches grow.",
        },
      ],
    },
    zones: [
      {
        key: "line",
        title: "Anodizing line",
        before: [
          "A crane operator carried every bar through eight baths - nine moves - and watched the time in each bath and the dripping over it.",
          "The rectifier's current was set by hand for the bar's area; the ampere-hours and the time to the coating's thickness were counted on paper.",
          "Twice a shift someone went round all the baths and wrote their temperature and level into a log.",
          "The batch's record was written by hand: the baths, the times, the current, the thickness.",
        ],
        now: [
          "The line's process runs the hoist by the recipe: lift, drip, travel, lower. It comes to a bar ten seconds before its time ends and waits over the bath.",
          "It sets the current density, counts the ampere-hours and the coating each bar gets - by the 720 rule about 20 µm in 45 minutes at 1.5 A/dm².",
          "Every bath has its temperature and level sensors and its thermostat; a warning comes when a bath leaves its band.",
          "Each bar's baths, times, current and thickness go into the history by themselves.",
        ],
        how: [
          "Nodes: process-bath (temperature, level, heater or cooler), hoist (position, lift), rectifier",
          "Process: anodizing-line - the recipe, the hoist's timeline, the baths' models",
          "The panel: the moving hoist and each bar's step timer",
        ],
        handover: ["The worker hangs the parts on the bar in the load tray and presses the green button beside it - only then the hoist takes the bar.", "A finished bar waits in the unload tray; the line's lamp blinks yellow until the worker takes the parts off and presses the green button.", "At the oven the door opens as the worker comes with the cart, and closes behind the parts; the drying counts from his button.", "The red button stops the hoist; only a person's green button releases it."],
        people: ["Loading and unloading the bars", "The baths' titration", "The decision when something goes wrong"],
      },
      {
        key: "chem",
        title: "Chemistry and wastewater",
        before: [
          "Each shift someone checked the baths' strength and topped them up with the concentrates by hand.",
          "The concentrates' stock was checked by eye; an order went out when a tank looked low.",
          "Several times a day the wastewater's pH was measured, the reagent dosed and the logbook filled in - the German wastewater ordinance (AbwV) asks for an operating logbook with the self-monitoring results.",
        ],
        now: [
          "Each bar carries some solution out of every bath it leaves. The dosing pump adds the concentrate back when the bath falls out of its band.",
          "Each tank's level, its litres a day and the days it lasts are known; a warning says to reorder, a critical message comes before the dosing stops.",
          "The transfer pump empties the collection tank by its levels; the caustic and the acid pumps hold the neutralization's pH; the settler's sludge is pressed into cakes in the filter press. The logbook comes from the measured series.",
        ],
        how: [
          "Nodes: chemical-tank (level, dosing pump), wastewater-treatment (levels, pH, flow, pumps, press)",
          "Process: chem-wastewater - the tanks, the dosing, the treatment",
          "The panel: the flows run along the pipes while their pumps work",
        ],
        handover: ["The reorder warning comes days ahead; a person accepts the delivery.", "The maintenance list says what is due now, soon and by plan: the concentrates, the filter cloth, the baths' top-ups."],
        people: ["The baths' analysis and its corrections", "Accepting the deliveries", "Taking the filter cakes away"],
      },
      {
        key: "machining",
        title: "Blanks and CNC machining",
        before: [
          "Each machine's state went into a shift's log; the OEE was counted by hand at the end.",
          "The saw's operator asked around what to cut; the bar stock was counted on the rack.",
        ],
        now: [
          "The machines' states and counters are read directly; the OEE is counted for each shift.",
          "The saw cuts for the machine with the fewest blanks; the metres left of each bar stock are seen, and a delivery comes before it runs out.",
        ],
        how: [
          "Nodes: cnc-machine (power, spindle, cycle), band-saw",
          "Process: machining - the jobs, the saw, the OEE",
          "The panel: the door rises for a setup, the head works behind the glass",
        ],
        handover: ["The operator clamps the blank and presses the green button - the cycle starts only then; his waiting and the machine's are counted apart.", "The saw's lamp blinks yellow when a machine's bin of blanks is empty."],
        people: ["Setting up the machines and checking the first part", "Changing the tools"],
      },
      {
        key: "ovenQc",
        title: "Drying oven, QC and packing",
        before: ["Someone watched the queue from the line and kept each batch's drying time.", "The thickness readings were written down; the passed, the rejected and the pallets were counted."],
        now: ["The oven's process takes the bars from the line, times them and hands them to QC.", "The coating gauge writes each reading into its batch; the rejects and the pallets are counted."],
        how: ["Nodes: drying-oven, coating-gauge", "Processes: drying-oven, quality-control"],
        handover: ["The oven's lamp calls the packer when a dried batch waits; the door opens only for him and closes again - the chamber keeps its heat."],
        people: ["Looking over the parts and the measurement itself"],
      },
      {
        key: "utilities",
        title: "Utilities",
        before: ["Rounds of the compressor, the chiller and the DI water, with notes."],
        now: [
          "The pressure, the temperatures and the DI water's conductivity are measured. The compressor loads by its band; the second DI column takes over during a regeneration; warnings come in time, the electricity is counted.",
        ],
        how: ["Nodes: air-compressor, process-chiller, di-water", "Process: shop-utilities"],
        handover: ["The warnings and the maintenance list call a person; between them the units run by themselves."],
        people: ["Servicing the units"],
      },
      {
        key: "shop",
        title: "The shop as a whole",
        before: ["The shift's report and the month's energy report were put together by hand."],
        now: [
          "The shift's report (made, rejected, electricity) and the month's energy report make themselves.",
          "The shop is one of the site's loads with its own meter and Ledger account; the day's peak is the highest 15-minute average, as the grid bills it. The baths are heated by the price: in the cheap hours stored to the top of their band, in the dear ones held at its bottom - never out of it.",
          "The AI assistant knows the whole shop: the shift's report and what comes next, a batch's whole way, what is off now and why.",
        ],
        how: ["Process: metal-shop - the summary, the batches, the peak; Energy Field and the Energy Ledger", "AI tools: metalShop.shift, metalShop.batch, metalShop.anomalies"],
        handover: ["The foreman sees the whole shop on one plan: the lamps, the warnings, and the popups of efficiency, utilisation, maintenance, consumption, events, traceability and orders."],
        people: [],
      },
    ],
  },
  economics: {
    title: "Factory: the economics of the automation",
    description: "How many hours of manual work the automation of a metal shop takes over, what they are worth to the employer, what it costs and how soon it pays back - with a calculator.",
    lead: "We counted it on our demo's shop: how much manual work the automation takes over, what it costs and how many months it takes to come back. Put your own figures into the calculator.",
    heroAlt: "An island at night: a CNC machine, a worker and stacks of coins growing month by month; the curve of savings crosses the line of the investment",
    go: "Count your shop",
    what: "What gets automated",
    figures: {
      freed: "hours of manual work a month go to the automation",
      people: "full-time posts: that much time people get for other work",
      capex: "for the hardware and the integrator's work",
      payback: "and the investment is back",
    },
    time: {
      title: "A manual line calls a person {interrDay} times a day",
      text: [
        "Moving a bar with the crane takes a minute and a half. But first you drop your own work and walk to the line, and afterwards you walk back and recall where you stopped. The harder the work and the longer the break, the longer it takes to get back into it.",
      ],
      points: [
        "A manual line calls {visitsManual} times for every bar: at each move.",
        "An automated one calls twice: to hang the parts and to take them off. That is {interrDayLeft} times a day, and a lamp shows when the tray waits. A break you can foresee is easier to prepare for.",
        "We count cautiously: {walk} min of walking and {resume} min to get back into the work. These breaks alone take {intH} hours a month.",
      ],
      alt: "A worker walks from the bench to the line of baths, arrows on the floor lead there and back; nine yellow lights above - nine calls for one bar",
    },
    walking: {
      title: "Set the places along the part's route",
      text: [
        "Draw on the shop's plan where a person walked in a day and you will see a tangle. Lean calls it just that: a spaghetti diagram.",
      ],
      points: [
        "In the demo's shop the places follow the part: the stock and the saw, the CNC, the line, the oven, packing. So every walk is short.",
        "The demo splits each person's day into work, walking and waiting. The utilisation window shows it.",
        "The demo runs sped up, so its shares are not a real shop's. The method is the same.",
      ],
      alt: "Two plans of a shop: at the left the machines stand anyhow and a person's ways form a red tangle; at the right the places stand in a row and the way is one short green arrow",
    },
    method: {
      title: "Hours on one pan, the investment on the other",
      text: [
        "For each operation we take three numbers: the minutes it takes by hand, the minutes left with Rasbora and how many times a month it happens. The difference is the hours the automation takes over. We multiply them by the cost of an hour of work and compare that with what the employer pays for the hardware, the integrator and the monthly support.",
      ],
      points: [
        "Volumes: a bar every 48 minutes round the clock, about 30 bars and 1200 parts a day. The CNC machines work two shifts on weekdays.",
        "An hour of work costs the employer {rate} €, contributions included (Destatis, 2025). For comparison, a skilled employee earns {gross} € gross a month, and a full-time post of 160 hours costs about {post} €.",
        "The minutes per operation are our estimates. You can change them in the calculator, as well as the volumes and the rate.",
        "The figures here are a real shop's. The demo shows the same processes sped up, minutes become seconds.",
      ],
      alt: "A balance: the pan with coins and a clock outweighs the pan with a control cabinet and a pump",
    },
    result: {
      title: "The automation takes over {share} of the manual work",
      total: "{freed} person-hours a month. That is about {people} full-time posts and {eur} € a month.",
      peopleRow: "Stays with people: loading, looking over, titration",
      totalRow: "Total",
    },
    people: {
      title: "This is not a cut",
      text: [
        "People move to the work a machine won't do: they load bars, look over parts, set up the CNC, analyse the baths and take on new orders. The same people get more done.",
      ],
      points: [
        "The estimate is cautious: it counts only the operations and the breaks for the line.",
        "A manual line often keeps its own crane operator on every shift, even when there is nothing to move. An automated one needs a person only to hang the parts and take them off, between other tasks.",
      ],
      alt: "At the left a hoist and a clock: what repeats is done by the line; at the right a worker at a bench with a part: what needs hands and experience",
    },
    capex: {
      title: "What to buy: {capex} €",
      text: [
        "We start with a shop where the crane is driven from a pendant and the baths have no sensors at all.",
      ],
      points: [
        "The integrator's hour is {eng} €. Freelance developers in Germany charge a median of 90 € net, half of them 80 to 100 €.",
        "Support, updates and spare sensors are {run} € a month.",
        "The prices are estimates at list-price level. The line's downtime during the refit is not counted.",
      ],
      alt: "What is bought: a control cabinet, the hoist's drive over the baths, probes in the baths, a dosing pump, level sensors, an industrial computer and a screen",
    },
    payback: {
      title: "How soon the money comes back",
      useful: "Not all the freed time goes into work, some of it is lost between tasks. So we count only {usefulShare}: {eurAll} € × {usefulShare} = {eurUseful} € a month.",
      formula: "{capex} € / ({eurUseful} € - {run} €) a month ≈ {payback} months",
      why: "It is quick because the dearest purchase, the hoist's automation, also frees the most hours. If there is nowhere to move people, the wait is longer: with half of the time put to work it is about {payback50} months.",
      chart: {
        alt: "A chart of the savings adding up by month. With {usefulShare} of the freed time put to work they cross the investment of {capex} € after {payback} months, with 50 % after about {payback50}",
        capex: "investment {capex} €",
        line: "{share} put to work",
        months: "months",
        unit: "thousand €",
      },
    },
    bottleneck: {
      title: "Before buying, find the bottleneck",
      text: [
        "Automation doesn't remove the bottleneck, it moves it. One weakest link sets the shop's output. Speeding up the rest is useless: so says the theory of constraints.",
      ],
      points: [
        "We ran into it ourselves. With longer baths the demo's line can hold two bars at once. Its model was played hours ahead and the output hardly grew: the hoist sets the pace, and there is only one.",
        "Earlier, at a faster pace, the machines waited for their operator most of the time. The shop was short of a person, not of machines.",
        "The line's process already plays its schedule ahead before it lets in a new bar. The same models can play a changed shop: a second hoist, another machine, a third shift. You see the bottleneck before the money is spent.",
      ],
      alt: "Crates of parts queue before a single hoist with a red clock over it; the two machines after it stand and wait",
    },
    beyond: {
      title: "What the hours don't show",
      text: [
        "Some of the gain can't be measured in hours, but the shop will feel it.",
      ],
      points: [
        { title: "Steady quality", text: "Every bar gets exactly its time in each bath and its ampere-hours. The coating is more even, the rejects are fewer." },
        { title: "Each batch's route", text: "The baths, the times, the current, the thickness and the pallet are recorded. They make up the customer's certificate and the in-house control a quality label asks for." },
        { title: "Safety", text: "Fewer people at open baths of acid and caustic." },
        { title: "Cheaper energy", text: "The baths heat in the cheap hours. Rasbora also watches the 15-minute peak the grid bills." },
        { title: "The wastewater logbook", text: "It fills itself from measured data, the way the ordinance asks." },
        { title: "Less searching for people", text: "Skilled metalworkers in Germany are almost as scarce as in the worst years (KOFA, 2025). If a bar needs fewer hands, the shop grows without new people too." },
      ],
      alt: "A batch's certificate with a green check and its parts, a shield over the baths, a clock over the bars of a price: the cheap hours are green",
    },
    profiles: {
      title: "Three shops to compare",
      cols: {
        profile: "Shop",
        what: "What it has",
        freed: "Freed, h a month",
        share: "Share of manual work",
        people: "Full-time posts",
        eur: "Put to work, € a month",
        capex: "Investment, €",
        payback: "Payback",
      },
      what: {
        small: "1 line on 2 weekday shifts, 12 bars a day; 1 CNC machine on 1 shift",
        medium: "1 line round the clock, 30 bars a day; 2 CNC machines on 2 shifts",
        large: "2 lines of 10 baths round the clock, 64 bars a day; 6 CNC machines on 3 shifts",
      },
      alt: "Three shops on three platforms: a line with one machine, a line with two, two lines with six",
    },
    calculator: { title: "Automation payback calculator", lead: "Pick a profile to see the order of the figures, then put in your volumes, rates and minutes." },
  },
  common: { back: "Factory", sources: "Sources", demo: "Open the shop in the demo", months: "months" },
};
