// The light articles in English (iot AGENTS_TO_DO.md, long task 16, 2026-11-09) - the Ukrainian ones
// (articles-uk.ts) are the originals.
import type { AqContent, AqDirection } from "./types";

export const articlesMetaEn: AqContent["articles"] = {
  eyebrow: "Articles",
  title: "Articles on the light",
  lead: "The light is more than a Wh/day target. How to split the day so the algae retreat, how rain replaces an air pump, and how to build your own light - from a spectrum to the seasons.",
  siestaChart: {
    title: "The demo's Siesta day: 1800 Wh, as the system runs it",
    total: "all the light, W",
    plant: "the plant channel, W",
    active: "4 h",
    dip: "3 h siesta",
    spectra: {
      moon: "Moonlight",
      sunrise: "Sunrise",
      sun: "Sunny day",
      overcast: "Overcast",
      rain: "Rain",
      sunset: "Sunset",
    },
  },
};

export const articlesEn: AqDirection[] = [
  {
    slug: "siesta",
    group: "article",
    title: "Siesta: a light day with a break",
    short: "A long day is what plants need - and algae too. How splitting the day in two cleared the algae in my planted tank, and how Nexus Edge runs such a day without taking a single watt-hour from the plants.",
    lead: "A planted tank needs a long bright day, and the algae are waiting for exactly that. Splitting the day in two with a pause in the middle is an old argument among aquarists. I tested it on my own tank - and in Nexus Edge it is now an ordinary light mode.",
    sections: [
      {
        title: "Light for the plants - and for the algae",
        text: [
          "Plants in a planted tank grow exactly as far as the light lets them: to keep red-leaved plants compact rather than stretching, a tank needs eight to ten hours of strong light a day.",
          "But the same day feeds the algae. A green film on the glass and stones, thread algae on the leaves, brown diatoms in a young tank - they answer the light faster than the plants and take whatever the plants don't use in time. The classic advice is a shorter, dimmer day. The algae do retreat - and so do the plants, the very reason the light is there.",
        ],
      },
      {
        title: "The argument over a split day",
        text: [
          "Hence another approach: don't shorten the day, split it in two with a pause in the middle. Its supporters say the plants come back to photosynthesis quickly after the pause and draw on their reserves, while the algae need long unbroken light - the pause throws them off.",
          "The other side answers that the day's light is the same, and the algae don't care whether it comes in one piece or two. Serious studies on aquariums are few, so everyone decides for themselves - on their own tank.",
        ],
      },
      {
        title: "My experiment",
        text: [
          "At one point I decided to check it myself. Before the experiment my planted tank had eight hours of light without a break, and the green algae on the glass and the leaves kept coming back.",
          "I changed nothing in the system except the light day: the same CO2, the same fertilisers, the same water changes, the same plants and fish. Instead of eight hours in a row - two active parts of four hours with a three-hour break between them (4-3-4).",
          "Within a couple of weeks the difference was plain to see: noticeably less green film, cleaner leaves. And it held through the months that followed. One tank is not a study - but the result was enough for such a day to become a mode of its own in the system.",
        ],
        points: ["Anatolii Semochko, the author of Nexus Edge"],
      },
      {
        title: "How Nexus Edge runs a day with a siesta",
        chart: "siesta",
        text: [
          "In the demo it is the daily profile \"Siesta\" for the Planted Aquascape tank: two bright parts of four hours (09:00-13:00 and 16:00-20:00) and three hours of siesta between them.",
          "Above all, the dose of light is not lost. The owner sets the day's light energy (1800 Wh in the demo), and the system recomputes the curve so the day gives exactly that many watt-hours. A siesta takes no light from the plants - it only spreads it differently in time: the green line on the chart is the plant channel, fully on in both bright parts.",
          "CO2 and the fertilisers follow the real light day, not the clock: CO2 opens before each bright part, so the plants start photosynthesis with carbon dioxide to spare.",
        ],
        shot: { name: "aq-light-day-siesta", caption: "The \"Siesta\" daily profile: periods with their spectra on a curve with a dip in the middle" },
      },
      {
        title: "Clouds instead of darkness",
        text: [
          "A siesta is not the light switched off. In the dip the light turns weak and cloudy: first the \"Overcast\" template, then \"Rainy Day\". The fish see an ordinary day, the tank stays alive for the people around it, the plants go on with slow photosynthesis - and the algae lack their long bright light.",
          "The morning starts with a sunrise, the evening ends with a sunset and then a moonlit evening. Each of these is a spectrum template of its own, easy to change for your tank.",
        ],
        shot: { name: "aq-light-curves-siesta", caption: "The \"Siesta\" day curve: two four-hour plateaus and the dip between them" },
        links: [
          { label: "How to edit the spectra, the curves and the seasons", page: "light-templates" },
          { label: "Setting up the light from the luminaire to Wh per day", page: "light-setup" },
        ],
      },
      {
        title: "Try it in the demo",
        steps: [
          "Open the Planted Aquascape tank and press Service - Main Light - Day.",
          "Expand \"Siesta\": its periods, spectra, curve and what it gives - the peak, Wh per day.",
          "The fast test button plays the whole day in a few seconds on the luminaire itself.",
          "To switch it on - make \"Siesta\" the active template on the Control tab.",
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
  {
    slug: "rain",
    group: "article",
    title: "Rain instead of an air pump",
    short: "Drops falling on the water bring oxygen in more quietly and naturally than bubbles. Rain as the main way, the air pump as a reserve, and lightning in the light - in development.",
    lead: "Every aquarium needs a moving surface: the water breathes through it. Usually an air pump does the job. Rain does the same - more quietly, more naturally and more beautifully. In Nexus Edge it is the next step, and part of it already works.",
    sections: [
      {
        title: "Why the surface must move",
        text: [
          "Oxygen enters the water, and surplus carbon dioxide leaves it, through the surface. The more the surface moves, the better the water breathes. An air pump does it with bubbles: they rise, break the surface and stir the water.",
          "But bubbles gurgle, the compressor hums, and in a planted tank an air pump also drives out by day the CO2 the owner pays to give the plants.",
        ],
      },
      {
        title: "Rain - the more natural way",
        text: [
          "A rain system takes water from the filter's outlet and sprinkles it over the surface through a perforated tube or nozzles. The drops break the surface just as bubbles do and bring oxygen in - with no compressor.",
          "For people it is the steady quiet sound of rain, more calming than any background noise. For the inhabitants it is familiar: many aquarium fish come from tropical rivers where the rains set the rhythm of life, and in many species the rainy season triggers spawning.",
          "Rain fits the light day well. By day, while the plants use CO2, rain is short or not needed. At night, with CO2 off and the plants breathing oxygen too, rain drives out the rest of the carbon dioxide and lifts the oxygen until morning.",
        ],
      },
      {
        title: "The air pump stays - as a reserve",
        points: [
          "An addition - when the rain isn't enough: warm water holds less oxygen in a heat wave, and a crowded tank uses it up fast",
          "An emergency - when the rain pump stops or the oxygen falls: the system switches the air pump on by itself and tells the owner",
          "The aeration service with its schedule and safe states already exists in Nexus Edge - rain will be one more output beside it",
        ],
        links: [{ label: "The aeration service", page: "aeration" }],
      },
      {
        title: "Lightning in the light - in development",
        text: [
          "Rain asks for light too: short flashes of the white channels in a cloudy day, like a distant storm. We are developing light effects for the templates that call for them: the \"Thunderstorm\" template will get lightning flashes, their frequency and brightness - the template's parameters.",
          "Today \"Thunderstorm\" is an ordinary spectrum template without flashes, and the aquarium panel already shows the weather element: the cloud, the rain and the lightning.",
        ],
      },
      {
        title: "What is there and what comes next",
        points: [
          "There: the aeration service with schedules, protection and messages",
          "There: the spectrum templates \"Overcast\", \"Rainy Day\", \"Thunderstorm\" for the day's cloudy and rainy periods",
          "There: the weather element on the aquarium panel - the cloud, the rain, the lightning",
          "In development: rain control - a pump or a valve as a node output with a schedule tied to the light day",
          "In development: lightning flashes in the light templates",
        ],
      },
    ],
  },
  {
    slug: "light-templates",
    group: "article",
    title: "Light templates: spectra, curves, seasons",
    short: "The five levels an aquarium's light is made of: a spectrum, a day curve, a daily profile, a week, a month and a year. How each editor works and why the seasons are there.",
    lead: "The light in Nexus Edge is built like a construction set: spectra make a day, days make a week, weeks make a month and a year. Each level has its own editor and shows what it can give. The owner picks one active template and sets one number - Wh per day.",
    sections: [
      {
        title: "The light's levels",
        points: [
          "A spectrum - each of the luminaire's channels' share: which colour shines and how much",
          "A day curve - the day's shape: how the power changes from midnight to midnight",
          "A daily profile - a curve painted with spectra: sunrise, day, clouds, sunset, night",
          "A week, a month, a year - which days go to which weekday, day of the month or season",
          "Over everything - the Wh/day target: the system scales any template so the day gives exactly that much energy",
        ],
      },
      {
        title: "The spectrum",
        text: [
          "A spectrum template is the channels' shares, a base power, an icon and a description. The plant channels are marked, so the system always knows how much light goes to the plants themselves. The preview shows the colour the luminaire will give.",
          "The demo has thirteen of them: from moonlight to a sunny day, clouds, rain and a storm. Copy one and change it for your luminaire.",
        ],
        shot: { name: "aq-light-spectrum-edit", caption: "The spectrum editor: the \"Sunny Day\" template's channel shares" },
      },
      {
        title: "The day curve",
        text: [
          "A curve is points of power every 30 or 60 minutes, dragged with the mouse right on the chart. A smooth curve rounds the steps between the points, a raw one keeps them.",
          "Every curve is drawn on one scale - so you see which gives more light. That is why \"Siesta\" looks modest in the editor next to the powerful curves: its shape matters, the dose comes from the Wh/day target.",
          "The fast test button plays the whole curve in a few seconds on the luminaire itself.",
        ],
        shot: { name: "aq-light-curves-siesta", caption: "The curve editor: \"Siesta\", every 30 minutes" },
      },
      {
        title: "The daily profile",
        text: [
          "A daily profile takes a curve and paints it with spectra: each period - its template from a given time. The band over the chart shows the light's colour through the day, the blue lines - the periods' borders.",
          "The profile's table shows what it can give: the peak power, Wh per day (all and the plants'), and the largest day without clipping a channel. If a period runs into a channel's limit, the template blinks and shows where.",
        ],
        shot: { name: "aq-light-day-siesta", caption: "The \"Siesta\" daily profile: eight periods from moonlight to a moonlit evening" },
      },
      {
        title: "The seasons: a week, a month, a year",
        text: [
          "The seasons decide which day shines today. The demo has one for each level, each telling why it is there.",
        ],
        points: [
          "The week \"Work week & weekend\": \"Siesta\" on the working days, while nobody admires the tank; the whole \"Demo Day\" at the weekend",
          "The month \"Algae break\": the work week for three weeks, then ten days of siesta",
          "The year \"Seasons\": winter's short day, the month's rhythm in spring and autumn, summer's long day",
        ],
        shot: { name: "aq-light-year", caption: "The year \"Seasons\": periods from a date, each a day, a week or a month" },
      },
      {
        title: "A season changes the day's shape, not the dose",
        text: [
          "The Wh/day target is the same all year, so the plants get the same energy in winter and in summer - only its spread over the day changes.",
          "There is a limit: a shorter day with the same dose needs more power. If the luminaire can't give the dose in a short day, the system says so in the templates' table. That happened to the demo's first winter day: six hours at full power couldn't hold 1800 Wh, and the winter day had to grow to nine hours.",
        ],
        shot: { name: "aq-light-week", caption: "The week \"Work week & weekend\": a day for every weekday" },
        links: [
          { label: "Siesta: a light day with a break", page: "siesta" },
          { label: "Setting up the light from the luminaire to Wh per day", page: "light-setup" },
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
];
