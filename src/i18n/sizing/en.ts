import type { SizingContent } from "./types";

export const en: SizingContent = {
  seoTitle: "How many panels, turbines and batteries - a calculator",
  description: "An energy system calculator on a real year of prices, sun and wind: grid, panels, turbines, batteries and consumption. See where more still pays and where it stops.",
  hero: {
    eyebrow: "Sizing an energy system",
    title: "How much sun, wind and storage do you need?",
    lead: "The first battery works every day. The tenth waits for its chance. Somewhere between them is the size beyond which more isn't worth paying for - and you can work it out before you buy.",
    facts: ["8,736 real hours: a year of prices, sun and wind", "Grid, panels, turbines, batteries and consumption together", "Runs in your browser; your figures stay with you"],
    go: "To the calculator",
    learn: "How the system learns",
    alt: "An island at night: five batteries, each bigger than the last, and a person choosing. Above them two lines: the saving bends, the price runs straight. Where the gap is widest, the battery is lit",
  },
  intro: {
    eyebrow: "Where it starts",
    title: "The saving is decided at the design stage",
    text: [
      "An energy system is a grid connection, generation, storage and consumption. Weather and prices act on it from outside every hour, and forecasts tell it what to expect next. All of this goes straight to the bill.",
      "A battery that's too small won't hold the day's sun; one that's too big stands idle; a weak connection can't make use of a cheap hour. No control system can put that right afterwards. So work out the sizes before you buy anything.",
    ],
    cards: [
      { title: "Grid", text: "It supplies what you're short of and takes what you have to spare. The connection's power decides how fast the batteries can fill in the cheap hours and how much sun you can sell." },
      { title: "Generation", text: "Every kilowatt of panels or turbines cuts what you buy. Energy you use yourself is worth the most; sold, it brings far less. So each further kilowatt earns a little less than the one before." },
      { title: "Storage", text: "It carries energy from a cheap hour to a dear one. Capacity sets how much it can carry, power how fast. A large capacity with little power can't give everything back within the evening peak." },
      { title: "Consumption", text: "It matters when you use energy, not only how much. A workshop running by day takes the sun directly. A home wakes up in the evening and needs a battery." },
      { title: "Weather and prices now", text: "Sun, wind, temperature and price change by the hour. The bigger the swings, the more a battery can earn." },
      { title: "Forecasts", text: "To leave room for tomorrow's sun, you have to know about it today. In the demo, forecast errors took about a fifth of what the batteries could have saved." },
    ],
    halves: {
      alt: "On the left one of three batteries is chosen on a drawing. On the right it works: the sun and the cheap hours fill it by the clock",
      title: "The result has two halves",
      cards: [
        { title: "Configuration", text: "How much of each to install. It's decided once, for years ahead, and it sets the most you can ever save." },
        { title: "Use", text: "When to charge, when to give back, what to move in time. Rasbora decides that every hour, to get as close to that limit as it can." },
      ],
      note: "The calculator below counts both halves together: for every size it lives through a whole year hour by hour and plans the batteries the way the system does.",
    },
  },
  calcSection: {
    title: "Solar, wind and battery calculator",
    lead: "Start from the example closest to your site and put in your own figures. The workshop is the site from our demo.",
    note: "Already have some of it? Set its price to 0, and only what's new is counted. The equipment prices in the examples are rough figures from the German market in 2026. Upkeep adds 2 % of the panels' price and 3 % of the turbines' price a year.",
  },
  calc: {
    presetsLabel: "Example",
    presets: { workshop: "Workshop", office: "Office", home: "Home" },
    groups: { use: "Consumption", grid: "Grid", pv: "Panels", wind: "Turbines", battery: "Batteries" },
    fields: {
      profile: "When you use it", dailyKwh: "Average per day, kWh",
      tariff: "Tariff", extraCt: "Added to the exchange price, ct/kWh", buyCt: "Buying price, ct/kWh", sellCt: "Selling price, ct/kWh",
      importKw: "Most you can draw, kW", exportKw: "Most you can feed in, kW", demandEurKw: "Peak demand charge, € per kW a year",
      pvCount: "Number of panels", pvW: "Power of one, W", pvEurKwp: "Installed price, € per kW", pvYears: "Service life, years",
      windCount: "Number of turbines", windKw: "Power of one, kW", windHubM: "Tower height, m", windEurKw: "Installed price, € per kW", windYears: "Service life, years",
      batteryCount: "Number of batteries", batteryKwh: "Capacity of one, kWh", batteryKw: "Power of one, kW", batteryEurKwh: "Installed price, € per kWh", batteryYears: "Service life, years",
    },
    profiles: { workshop: "Workshop, 7-19, less at weekends", office: "Office, 8-18 on weekdays", shop: "Shop, 8-20 except Sunday", constant: "Even, round the clock", home: "Home: morning and evening" },
    tariffs: { market: "Exchange, hourly", fixed: "Fixed price" },
    units: { pv: "kW", wind: "kW", battery: "kWh" },
    total: "Total",
    noLimit: "no limit",
    never: "never",
    failed: "The year's data didn't load. Please reload the page.",
    tiles: { before: "Monthly bill, grid only", after: "Monthly bill with the system", invest: "Cost of the equipment", payback: "Years to pay back", own: "Consumption covered on site" },
    over: "The connection is too small: the grid falls short for {h} hours a year.",
    chart: {
      title: "How much to install?", axis: "What to vary", saving: "Saves per month", cost: "Costs per month", net: "Difference",
      best: "best", now: "yours", perMonth: "€ per month", table: "The same figures as a table",
    },
    verdict: {
      best: "The best size is about {size} {unit}: it brings {net} € a month over its own cost.",
      even: "It only breaks even: the saving barely covers the cost. About {size} {unit} is the most that makes sense.",
      more: "Even {size} {unit} pays. The limit here is the roof, the land or the budget, not the return.",
      none: "It doesn't pay at this price. It would start to below {price} € per {unit}.",
    },
  },
  read: {
    title: "How to read the chart",
    lead: "The chart changes the size of one element. Everything else stays as you entered it.",
    cards: [
      { title: "The teal curve is the saving", text: "It climbs fast at first, then slower and slower. A battery's first kilowatt-hours work almost every day, the last ones a few times a year." },
      { title: "The orange line is the cost", text: "The purchase price spread over the service life, plus upkeep. Twice the equipment costs twice as much." },
      { title: "The best size is where the gap is widest", text: "Not where the lines cross: there you only break even. And if the orange line is higher everywhere, don't buy." },
    ],
  },
  decides: {
    eyebrow: "What decides",
    title: "Why your neighbour gets a different answer",
    lead: "Four things move the answer most. You can try each of them in the calculator.",
    cards: [
      { title: "Spare sun", text: "A battery earns when there is something to store by day and someone to use it in the evening. Take away the workshop's panels and turbines, and its batteries stop paying.", alt: "By day the panels fill the battery, in the evening it runs the house" },
      { title: "Price swings", text: "On an exchange price a battery buys the cheap hours and gives back in the dear ones. On a fixed price it lives off your own surplus alone, and in the workshop it no longer pays.", alt: "The price swings and the battery earns. The price is even and it stands idle" },
      { title: "The height of the tower", text: "Kassel has little wind, and the workshop's turbines at 37 metres don't pay. Try 100 metres: they give twice the energy.", alt: "A low turbine among the trees gives one bolt, a tall one above them gives two" },
      { title: "The connection and the demand charge", text: "Many businesses also pay for their highest power of the year. A battery then cuts that peak, and a bigger one makes sense. Your grid operator's price list has your rate.", alt: "The tallest bars of consumption are cut at a line: the battery supplies the top" },
    ],
  },
  own: {
    title: "How to get a closer answer",
    lead: "The calculator gives a direction. A buying decision needs your own data.",
    steps: [
      { title: "Record what you have", text: "Start with a meter and a log. Even without panels or batteries, Rasbora records consumption and prices every quarter of an hour." },
      { title: "Wait for more than one season", text: "Going by 55 winter days, the demo's batteries would take 17 years to pay back. Going by a full year, nine and a half. In winter there's hardly anything to store." },
      { title: "Calculate on your own days", text: "The same days are run through the plan with different sizes. Compare those, not the month before buying with the month after." },
      { title: "Check it once it's installed", text: "The daily review shows what the system really saved and how much the forecast's errors took." },
    ],
  },
  honest: {
    eyebrow: "To be honest",
    title: "What the calculator doesn't know",
    cards: [
      { title: "Your weather", text: "The sun and wind are Kassel's, in the middle of Germany, with the panels facing south at 30°. Further south there's more sun, on the coast more wind." },
      { title: "Future prices", text: "This is the year 2026. The next one will differ, and a battery lasts fifteen." },
      { title: "Your short peaks", text: "Consumption here is even within each hour. A real machine jumps within seconds, so cutting peaks may bring more than this, or less." },
      { title: "Taxes, loans and grants", text: "They aren't included, and neither is the control system itself. The batteries' saving is already cut by a fifth: that's what the forecast's errors took in the demo." },
    ],
  },
  sources: "Sources",
};
