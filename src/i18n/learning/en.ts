import type { LearningContent } from "./index";

export const en: LearningContent = {
  seoTitle: "A system that learns from its own data: how Rasbora uses its logs",
  description: "Rasbora records what it expected and what happened, reviews the day when it ends and looks at similar days the next morning. One loop in seven steps, three real days from the demo, and the honest limits.",
  hero: {
    eyebrow: "Learning from its own data",
    title: "Every day makes the next plan more accurate",
    lead: "Most systems collect data to draw a chart. Rasbora also goes back to it: it checks the forecast against what happened, reviews yesterday's decisions and uses the result tomorrow.",
    facts: [
      "Plain statistics you could check on paper",
      "Runs on your own server and needs no AI",
      "With too little data it doesn't guess - it leaves things as they are",
    ],
    docs: "Documentation",
    demo: "Live demo",
    alt: "A night island in 3D: cards of past days hang over it in an arc, three similar ones are lit and pass their light to today's card",
  },
  more: "How the system learns",
  principles: {
    title: "What we mean by learning",
    lead: "There is no neural network here quietly changing how your equipment behaves. There are three simple rules.",
    cards: [
      { title: "You can see where a number comes from", text: "Averages, ratios, nearest days. Every decision comes with what it rests on: which days, what difference, how much money." },
      { title: "The data stays with you", text: "The history sits in a database on your server, and the sums are done there too. Only the weather forecast and the electricity prices come from outside." },
      { title: "Caution is built in", text: "A correction to the solar or wind forecast can't exceed 50 %. If there are few similar days, or they disagree, the strategy stays as it is." },
    ],
    note: "What changes is the figures in the forecast and the choice of strategy. The system never rewrites its safety rules.",
  },
  layers: {
    eyebrow: "One loop",
    title: "Seven steps from a record to a decision",
    lead: "The loop is most complete in the Energy Ledger, the process that plans a site's energy. So that's where we'll show it.",
    items: [
      {
        id: "record",
        title: "Record what was expected and what happened",
        text: [
          "Every 15 minutes the system puts two numbers side by side: the forecast and the fact. It does this for sun, wind and consumption, and adds the price and the charge of the batteries.",
          "Commands have a log of their own: what was changed, when, and by whom - a person, a process or the AI. When you stop selling to the grid or change the battery reserve by hand, the system asks why. You don't have to answer, but a month later that answer is what explains an odd chart.",
        ],
        points: [
          "If the forecast isn't recorded, you never find out how wrong it was",
          "Long periods have ready hourly and daily summaries, so a year's chart opens quickly",
        ],
        alt: "A meter marked 15 min and a row of bars: glass ones for the forecast, solid ones for the fact, two orange ones that missed the forecast",
        more: "The logs the system keeps",
      },
      {
        id: "forecast",
        title: "Fit the forecast to your site",
        text: [
          "A weather forecast doesn't know that a tree shades your panels in the afternoon. The system sees that this month they give, say, 12 % less than they should. So it expects 12 % less tomorrow as well.",
          "In the same way it finds out what your turbines really deliver, and that on Tuesdays at eight the workshop draws 38 kW more than calculated.",
        ],
        points: [
          "The corrections come from the last four weeks",
          "The sun is corrected month by month, consumption by weekday and hour",
          "The fact is compared with the forecast before correction - otherwise the system would wipe out what it had learned",
        ],
        alt: "Solar panels in a tree's shade, a wind turbine and a house, each with a correction over it: -12 %, +7 %, +38 kW",
        more: "What the Ledger learns",
      },
      {
        id: "review",
        title: "Review the day when it's over",
        text: [
          "Once the day has ended, its weather, prices and consumption are known exactly. The system plans that day again with each of its strategies and sees what it could have cost.",
          "It splits the difference in two: what the forecast's error cost, and what the choice of strategy cost. That tells you which of them needs fixing.",
        ],
        points: [
          "Counted in money, including battery wear and the energy left in the batteries overnight",
          "Advice appears only when the gain is worth it - from one euro a day by default",
          "Risky advice says so: a smaller reserve pays off \"only if the outage risk allows it\"",
        ],
        alt: "Scales with coins: the day as it ran on the left, the best it could have been on the right, almost in balance",
        more: "The day's review in the Ledger",
      },
      {
        id: "notes",
        title: "Add what the figures can't tell",
        text: [
          "A sensor doesn't know that tomorrow is a holiday, that the grid operator has announced an outage, or that an inverter is away for repair. That's what day notes are for.",
          "A note changes the plan at once: before an outage the batteries are charged in advance, and on a day off consumption follows the day-off profile. Later, a day off is compared with other days off first.",
        ],
        points: [
          "The system enters public holidays itself, from your country's calendar",
          "The rest you add; the AI can suggest a note too",
          "Energy and heating each have their own notes - a room closed for a week, for example",
        ],
        alt: "A wall calendar with three markers - a star for a holiday, a bolt for an outage, a wrench for maintenance - and a person thinking beside it",
        more: "Day notes in energy",
      },
      {
        id: "similar",
        title: "Find similar days",
        text: [
          "In the morning the system sketches the day ahead: how much sun, what wind and temperature, how high the prices are and how much they swing, working day or not, the time of year. Then it looks through the past year for the five days most like it.",
          "What counts isn't the strategy that ran on those days but the one the review found best. That's why even a day that went badly is useful.",
        ],
        points: [
          "The more alike a day is, the more it weighs",
          "At least three similar days are needed, and half the weight must back one strategy",
          "If they disagree, the current strategy stays, and the plan says why",
        ],
        alt: "A row of past days' cards: three sunny ones raised and lit, with lines running to today's card",
        more: "The strategies and how one is chosen",
      },
      {
        id: "plan",
        title: "Turn experience into a plan",
        text: [
          "A strategy isn't an action yet. From the strategy, the corrected forecasts and the prices, the system draws up the batteries' schedule: when to charge, when to wait, when to give back. It does so again every hour, and whenever new prices or a new note arrive.",
          "You decide who picks the strategy: it can be fixed, the system can propose one, or it can be taken from similar days each morning.",
        ],
        points: [
          "Five strategies: least cost, self-sufficiency, reserve, peak shaving, sales",
          "The charge limits, the reserve and the grid connection's limit hold under every one of them",
        ],
        alt: "A battery and a day's schedule: green bars for charging, orange for giving back, red limits above and below and a padlock",
        more: "How the plan is made",
      },
      {
        id: "reads",
        title: "Let the AI read the log",
        text: [
          "Everything so far works without AI. The AI adds what statistics can't do: it reads the records together and explains them in words. Why was yesterday more expensive? What happened in the half hour before the alarm? Why is one block of panels behind its neighbours?",
          "Its answers rest on the same logs, reviews and similar days that you can see. And if it advises a change, its proposal goes through every check, like any other.",
        ],
        points: [
          "A plan for the day in the morning and a report on the day before, on a schedule",
          "It can propose a strategy, a reserve or a day note",
          "You set how much it may do: Off, Confirm or Auto",
        ],
        alt: "The AI over an open logbook, a line from it to a proposal card with buttons, a person beside the card",
        more: "AI under control: seven layers",
      },
    ],
  },
  also: {
    title: "The same idea outside energy",
    lead: "There's no full loop with a daily review here yet. But the system's own history already replaces guesswork.",
    cards: [
      { title: "When to clean the filter", text: "The aquarium watches how fast its filter has been clogging since the last cleaning and works out how many days are left. Not \"once a month\", but when it's really time." },
      { title: "When the CO2 runs out", text: "The fall in pressure, or the bubble counter over the last few days, shows how much is used. So the next cylinder can be ordered in good time." },
      { title: "What cold weather costs", text: "The last 14 days show how much electricity heating adds for every degree it gets colder. Where there's no heating planner, the consumption forecast builds on that." },
      { title: "What lags behind its neighbours", text: "Panel blocks are compared with each other under the same sky. One that gives clearly less is dirty, shaded or faulty, and the AI will point it out." },
    ],
  },
  example: {
    eyebrow: "An example",
    title: "Three real days from the demo",
    lead: "The demo's weather and prices are real, its equipment is simulated. The site's electricity cost between 790 and 1,430 euros on each of these days.",
    head: ["Day", "What happened", "What the review showed"],
    rows: [
      ["22 December", "Consumption was 4 % higher than expected", "The forecast's error cost €4.65. The strategy was the right one"],
      ["25 December", "The calendar expected a day off, but the workshop ran: 3,902 kWh instead of 2,448", "The forecast's miss cost nothing. The Reserve strategy, though, would have been €3.29 cheaper"],
      ["28 December", "Consumption was 6 % higher than expected", "A difference of €1.12. Nothing to fix"],
    ],
    note: "Christmas taught us the most: being 59 % wrong in kilowatt-hours can cost next to nothing, while being 4 % wrong on another day costs almost five euros. That's why the review counts money, not percentages.",
  },
  check: {
    eyebrow: "Another answer from the log",
    title: "Are more batteries worth buying?",
    lead: "With the days on record, you can check before you buy. We took 55 days of the demo, November to December, and ran them through the same plan with bigger batteries.",
    head: ["Batteries", "Save per month", "Payback by 55 winter days", "Payback by a full year"],
    rows: [["268 kWh, as now", "€560", "17 years", "9.5 years"], ["536 kWh", "€1,000", "19 years", "11 years"], ["1,072 kWh", "€1,590", "24 years", "15 years"]],
    note: "On its own, the winter log would have said \"don't buy\". A year with its summer sun says otherwise: batteries twice the size would pay. So before a big purchase, let the log see every season.",
    more: "The calculator: how many panels, turbines and batteries you need",
    to: "/energy-sizing/",
  },
  start: {
    title: "How to start",
    lead: "You don't have to switch everything on at once. Let some history build up first.",
    steps: [
      { title: "The first weeks: collect", text: "Keep a fixed strategy. After a week the consumption forecast already has corrections for every day of the week." },
      { title: "Then: read the reviews", text: "See where the money goes - to the forecast or to the strategy. Mark unusual days with notes." },
      { title: "Later: hand over the choice", text: "Once the advice has matched your own judgement for a few weeks, switch on the choice by similar days. You can go back to a fixed strategy at any time." },
    ],
  },
  honest: {
    eyebrow: "To be honest",
    title: "What not to expect",
    cards: [
      { title: "A new system knows nothing yet", text: "On the first day there is nothing to compare with. And to have seen every season, it needs a year." },
      { title: "An unusual day skews the average", text: "If the workshop suddenly ran on a holiday, that day affects the corrections for another four weeks. A note helps the plan, but doesn't take the day out of the average." },
      { title: "Similar isn't the same", text: "A new machine or a new tariff changes the site, and the old days know nothing about it. After a big change, go back to a fixed strategy for a few weeks." },
      { title: "It won't work wonders with the bill", text: "In winter the demo's batteries save about 560 euros a month, and a better choice of strategy adds only a few euros a day to that. What you'd gain depends on your batteries, your prices and how much of your use can be moved in time." },
    ],
  },
  sources: "Sources",
};
