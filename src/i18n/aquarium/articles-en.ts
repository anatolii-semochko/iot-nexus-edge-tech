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
    short: "A long day is what plants need - and algae too. How splitting the day in two cleared the algae in my planted tank, and how Rasbora runs such a day without taking a single watt-hour from the plants.",
    lead: "A planted tank needs a long bright day, and the algae are waiting for exactly that. Splitting the day in two with a pause in the middle is an old argument among aquarists. I tested it on my own tank - and in Rasbora it is now an ordinary light mode.",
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
          "A siesta is not a self-sufficient way to fight algae in an aquarium. But the approach works, and together with the other ways of fighting algae and stable parameters in the system it has a good chance of giving a better result in the end than any of them alone. All the more so as Rasbora offers it out of the box - with no extra money, hardware or labour.",
        ],
        points: ["Anatolii Semochko, the author of Rasbora"],
      },
      {
        title: "A siesta is one link of the chain",
        text: [
          "No single trick beats the algae - a balance does: the plants must use the light and the nutrients faster than the algae can. A siesta works together with the rest of that balance:",
        ],
        points: [
          "Steady CO2 through the light day - what the plants lack most and the algae profit from",
          "Balanced fertilisers in small daily doses - no surplus of nitrate and phosphate, no starving plants",
          "Regular water changes - even chemistry instead of swings between big changes",
          "Enough fast-growing plants - they take the nutrients from the algae",
          "Good circulation and filtration - no dead corners, a clogging filter noticed in time",
          "A UV steriliser against algae floating in the water",
          "Cleaners among the inhabitants: shrimps, snails, otocinclus",
          "Light counted in Wh per day - exactly as much as the plants can use",
        ],
      },
      {
        title: "All of it is already in the Rasbora Aquarium System",
        text: [
          "The Rasbora Aquarium System has a whole set of systems for this balance, and the siesta is just one of them: CO2 fed by pH, daily fertiliser doses checked against the bottles' levels, a daily automatic water change, circulation with the filter's clogging watched, a UV steriliser, water-quality probes with their calibration, and light run by its daily energy.",
          "Each service keeps its own parameter even, and the siesta takes care of the light. Together they give exactly the stability the plants like and the algae don't.",
        ],
        links: [
          { label: "The CO2 service", page: "co2" },
          { label: "Fertilisers", page: "fertilizers" },
          { label: "Water change", page: "water-change" },
          { label: "Probes and water quality", page: "water-quality" },
          { label: "UV steriliser", page: "uv" },
        ],
      },
      {
        title: "How Rasbora runs a day with a siesta",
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
    short: "Drops falling on the water bring oxygen in more quietly and naturally than bubbles. How rain works, why it belongs to the night and how Rasbora will run it.",
    lead: "An aquarium breathes through its surface, so the surface has to move. Usually an air pump sees to that. Rain does the same, only quieter, more naturally and more beautifully. Rasbora already has a place for rain and lightning; the control is still in development.",
    sections: [
      {
        title: "Why the surface must move",
        text: [
          "Oxygen enters the water through the surface, and surplus carbon dioxide leaves the same way. The livelier the surface, the faster both of them go.",
          "An air pump does it with bubbles: they rise, break the surface and stir the water. But bubbles gurgle and the compressor hums. In a planted tank there is one more drawback: by day the air pump drives out the CO2 you buy for the plants.",
        ],
      },
      {
        title: "How rain works",
        text: [
          "A spray bar - a tube with a row of holes - lies above the water. The filter or a pump of its own feeds it. The drops fall, break the surface and take air in with them. No compressor is needed.",
          "The height of the bar and the direction of the holes set how hard it rains. High above the water it is real rain: plenty of oxygen and the sound of drops. Just over the surface it is a light ripple. Aim the jets at the glass and the water dies against it, hardly moving the surface. Under water the same bar gives only an even current.",
        ],
        points: [
          "Oxygen without a compressor and without bubbles in the water",
          "The film of protein and bacteria on the surface breaks, and the water breathes freely",
          "Rain sounds steady - calmer than a humming compressor",
          "Fish know it: many come from tropical rivers where the rains set the rhythm of life",
        ],
      },
      {
        title: "Night is the time for rain",
        text: [
          "At night there is no light, so the plants make no oxygen. Everyone gives off carbon dioxide: the fish, the plants, the bacteria in the filter. The CO2 feed is off, so it can pour. The rain drives out the surplus and brings oxygen in exactly when there is least of it.",
          "By day rain is a light shower of a few minutes under a cloudy sky. A longer, harder one would wash out the CO2 being fed to the plants.",
          "CO2 stays steady only when the surface moves the same way every day. So the rain follows a schedule tied to the light day, not a whim.",
        ],
        points: [
          "Splashes and evaporation: you top up more often, and the lid collects condensation",
          "Choose a quiet pump and find the bar's height by ear",
          "Heavy rain is not for fish that like still water",
        ],
      },
      {
        title: "The rainy season - honestly",
        text: [
          "To bring fish to spawn, aquarists have long staged a rainy season for them. First a \"dry season\" with a lower water level. Then several days of changes with soft water, 1-2 °C cooler. Rain from the bar completes the picture.",
          "But experienced keepers agree that fish answer the change in temperature and water chemistry, not the drops themselves. And species differ: check how each one lives in the wild. Rain is a fine addition here, not a magic button.",
        ],
      },
      {
        title: "Rain in Rasbora",
        text: [
          "The light template will run the rain. Put \"Rainy Day\" or \"Thunderstorm\" on the middle of the day, and the rain comes on together with the spectrum.",
          "A pump of its own will make the rain, in levels from a drizzle to a downpour. The template or a schedule sets the level: a light drizzle in a cloudy siesta, a steady rain at night.",
          "The tank can also follow the weather outside. The weather node's sensor sees rain, and the system switches to \"Rainy Day\" and starts a short light shower. If there is a storm outside, lightning comes too.",
        ],
        links: [{ label: "Siesta: a light day with a break", page: "siesta" }],
      },
      {
        title: "Lightning - two ways",
        points: [
          "By the template. \"Thunderstorm\" gives short flashes of the white channels in a cloudy light. You set how often and how bright.",
          "By a real storm. The weather node's light sensor catches a flash outside, and the system repeats it in the tank.",
        ],
        text: ["For now \"Thunderstorm\" is only a stormy light, without flashes. And to keep up with real lightning, the weather node has to read its light sensor more often."],
      },
      {
        title: "The air pump stays - as a reserve",
        points: [
          "When the rain isn't enough. In a heat wave warm water holds less oxygen, and a crowded tank uses it up fast.",
          "When something breaks. If the rain pump stops or the oxygen falls, the system switches the air pump on by itself and tells you.",
        ],
        text: ["The aeration service with its schedule and safe states already works. Rain will be one more helper for it."],
        links: [{ label: "The aeration service", page: "aeration" }],
      },
      {
        title: "What is there and what comes next",
        partsGrid: "plain",
        parts: [
          { title: "Already there", points: ["The aeration service: schedule, protection, messages", "The light templates \"Overcast\", \"Rainy Day\", \"Thunderstorm\"", "The cloud, the rain and the lightning on the aquarium's panel", "The weather node: light, wind, rain"] },
          { title: "In development", points: ["The rain pump with levels: by a light template, a schedule or the rain outside", "Lightning flashes in the templates", "Lightning together with the storm outside"] },
        ],
      },
    ],
  },
  {
    slug: "light-templates",
    group: "article",
    title: "Light templates: spectra, curves, seasons",
    short: "The five levels an aquarium's light is made of: a spectrum, a day curve, a daily profile, a week, a month and a year. How each editor works and why the seasons are there.",
    lead: "The light in Rasbora is built like a construction set: spectra make a day, days make a week, weeks make a month and a year. Each level has its own editor and shows what it can give. The owner picks one active template and sets one number - Wh per day.",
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
        points: [
          "The power - all the channels together; change it and every slider moves in proportion (the + button goes grey once a channel reaches its maximum)",
          "A slider for each of the luminaire's channels - in its colour, from zero to the channel's maximum",
          "The test shows on the luminaire what is in the form right now - before saving",
        ],
        shot: { name: "aq-light-spectrum", caption: "The spectrum templates: the colour, the power, Wh per day" },
        shots: [
          { name: "aq-light-spectrum-edit", caption: "The spectrum editor: the \"Sunny Day\" template" },
          { name: "aq-light-spectrum-edit-2", caption: "The spectrum editor: \"Tropical Sun\" - the plant channels and the warm white near their maximum" },
        ],
      },
      {
        title: "The day curve",
        text: [
          "A curve is points of power every 30 or 60 minutes, dragged with the mouse right on the chart. A smooth curve rounds the steps between the points, a raw one keeps them.",
          "Every curve is drawn on one scale - so you see which gives more light. That is why \"Siesta\" looks modest in the editor next to the powerful curves: its shape matters, the dose comes from the Wh/day target.",
          "The fast test button plays the whole curve in a few seconds on the luminaire itself.",
        ],
        points: [
          "The step - the points' grid: 1 to 60 minutes",
          "Smooth / Raw - smooth changes or steps",
          "The chart's zoom (Fit, 2x ... 16x) - to drag the points of a fine step comfortably",
          "The test - the spectrum to play the curve with, and the duration: a curve has no spectrum of its own",
        ],
        shot: { name: "aq-light-curves", caption: "The day curves: the shape, the peak, Wh per day" },
        shots: [
          { name: "aq-light-curves-edit", caption: "The curve editor: \"Summer Day\" - a long day with one plateau" },
          { name: "aq-light-curves-siesta", caption: "The curve editor: \"Siesta\" - two plateaus and the dip between them" },
        ],
      },
      {
        title: "The daily profile",
        text: [
          "A daily profile takes a curve and paints it with spectra: each period - its template from a given time. The band over the chart shows the light's colour through the day, the blue lines - the periods' borders.",
          "The profile's table shows what it can give: the peak power, Wh per day (all and the plants'), and the largest day without clipping a channel. If a period runs into a channel's limit, the template blinks and shows where.",
        ],
        points: [
          "The curve - the day's shape the profile takes its power from",
          "The periods - a start time (the ± buttons move it by a step), a spectrum, an order; Add Period adds one",
          "The step - only for convenience: how many minutes the periods' borders move by",
        ],
        shot: { name: "aq-light-day", caption: "The daily profiles: the colour band, the peak and Wh per day of each" },
        shots: [
          { name: "aq-light-day-edit", caption: "The \"Summer Day\" daily profile: sunrise, a long sunny day, sunset, night" },
          { name: "aq-light-day-siesta", caption: "The \"Siesta\" daily profile: eight periods from moonlight to a moonlit evening" },
        ],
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
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
];
