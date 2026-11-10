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
          "A siesta is not a self-sufficient way to fight algae in an aquarium. But the approach works, and together with the other ways of fighting algae and stable parameters in the system it has a good chance of giving a better result in the end than any of them alone. All the more so as Nexus Edge offers it out of the box - with no extra money, hardware or labour.",
        ],
        points: ["Anatolii Semochko, the author of Nexus Edge"],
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
        title: "All of it is already in the Nexus Edge Aquarium System",
        text: [
          "The Nexus Edge Aquarium System has a whole set of systems for this balance, and the siesta is just one of them: CO2 fed by pH, daily fertiliser doses checked against the bottles' levels, a daily automatic water change, circulation with the filter's clogging watched, a UV steriliser, water-quality probes with their calibration, and light run by its daily energy.",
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
    short: "Surface spray aeration: drops falling on the water bring oxygen in more quietly and naturally than bubbles. How rain works, what to watch in a planted tank, and how Nexus Edge will run the rain and the lightning.",
    lead: "Every aquarium needs a moving surface: the water breathes through it. Usually an air pump does the job. Rain - surface spray aeration - does the same more quietly, more naturally and more beautifully. In Nexus Edge the rain and the lightning are built into the light system and the aquarium panel; we are finishing the control logic now.",
    sections: [
      {
        title: "Why the surface must move",
        text: [
          "Oxygen enters the water, and surplus carbon dioxide leaves it, through the surface. The more the surface moves, the faster the gas exchange - both ways: the water takes up oxygen faster and gives off CO2 faster.",
          "An air pump does it with bubbles: they rise, break the surface and stir the water. But bubbles gurgle, the compressor hums, and in a planted tank an air pump drives out by day the CO2 the owner pays to give the plants.",
        ],
      },
      {
        title: "How rain works",
        text: [
          "A rain system is a spray bar: a tube with a row of holes above the water. Water from the filter's outlet or a pump of its own leaves the holes in jets, the drops fall on the water, break the surface and draw air into it - with no compressor.",
          "The bar's height and the holes' direction decide how strong the rain is: high above the water - real rain, strong aeration and the sound of drops; just over the surface - a light ripple; jets at the glass - the water dies against it and hardly moves the surface. Under the water the same bar gives only an even current, no aeration.",
        ],
        points: [
          "Oxygen with no compressor and no bubbles in the water column",
          "The film on the surface (protein, bacterial) breaks - the water breathes freely",
          "The steady sound of rain - calmer than any background noise",
          "Familiar to the inhabitants: many aquarium fish come from tropical rivers where the rains set the rhythm of life",
        ],
      },
      {
        title: "The rainy season - honestly",
        text: [
          "Aquarists have long imitated the rainy season to bring fish to spawn: first a \"dry season\" with a lower water level, then several days of changes with cooler (1-2 °C) soft water. A spray bar raining during those changes is part of the imitation.",
          "But experienced keepers agree: the fish answer the change of temperature and chemistry first, not the drops themselves. And species differ - check each against its native habitat. Rain is a fine addition here, not a magic button.",
        ],
      },
      {
        title: "Best at night",
        text: [
          "The main rule of rain in an aquarium: the real rain at night, by day only short light showers.",
          "At night there is no light, photosynthesis stops, and everything gives off carbon dioxide: the fish, the plants, the filter's bacteria. The CO2 feed is off, so the night rain actively drives out that surplus and brings oxygen in exactly when the tank has least of it. The water meets the morning with steady oxygen and no surplus CO2.",
          "By day the rain is a short light shower of a few minutes: beautiful, with cloudy light, but not long enough to wash out the CO2 fed to the plants.",
        ],
      },
      {
        title: "Careful: rain and CO2",
        text: [
          "In a CO2-injected planted tank strong aeration by day washes out the carbon dioxide fed to the plants. So by day the rain is short or light, and the main work is at night: CO2 is off, the plants breathe oxygen too, and the rain drives out the rest of the carbon dioxide and lifts the oxygen until morning.",
          "Steadiness matters as well: stable CO2 needs a steadily moving surface. So the rain follows a schedule tied to the light day rather than switching on and off at random.",
        ],
        points: [
          "Splashes and evaporation - topping up more often, condensation on the lid",
          "The rain pump's noise - a quiet pump and the right height of the bar",
          "Strong rain over calm zones - not for fish that like still water",
        ],
      },
      {
        title: "Rain in Nexus Edge - as designed",
        text: [
          "The rain and the lightning are part of the system from the start. The indicators are already on the aquarium panel: the cloud, the rain and the lightning. The settings live in the light templates: a period of the day with a rainy or stormy template (\"Rainy Day\", \"Thunderstorm\") can switch on the rain and the storm along with its spectrum. We are finishing the control logic now.",
          "A pump of its own will run the rain, with levels - from a drizzle to a downpour, each level its own pump power. The level comes from the light template or a schedule, so a cloudy siesta by day can bring a light drizzle and the night a steady rain that drives out CO2 and adds oxygen.",
          "The rain can follow the rain outside too: when the weather node's rain sensor sees rain, the system switches to the rain spectrum template (\"Rainy Day\" by default), starts a short light shower and, if there is a storm outside, the lightning. The tank lives with the weather behind the window.",
        ],
        links: [{ label: "Siesta: a light day with a break", page: "siesta" }],
      },
      {
        title: "Lightning - two ways",
        points: [
          "By the template: \"Thunderstorm\" gives short flashes of the white channels in the cloudy light; their frequency and brightness - the template's parameters",
          "By the real weather: the weather node has a light sensor; short flashes on it - a storm outside - are repeated in the tank, so the tank's storm matches the one behind the window",
          "Now: the \"Thunderstorm\" spectrum without flashes; for the sync the weather node is to read its light sensor more often, to catch a flash",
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
        title: "What is there and what comes next",
        points: [
          "There: the aeration service with schedules, protection and messages",
          "There: the spectrum templates \"Overcast\", \"Rainy Day\", \"Thunderstorm\" for the day's cloudy and rainy periods",
          "There: the indicators on the aquarium panel - the cloud, the rain, the lightning",
          "There: the weather node with its light sensor, wind and rain",
          "In development: the rain pump with levels, switched by the light templates, a schedule or the rain outside",
          "In development: lightning flashes in the templates and the sync with a storm outside through the weather node",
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
          { label: "Setting up the light from the luminaire to Wh per day", page: "light-setup" },
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
];
