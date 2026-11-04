import type { SlowContent } from "./types";

export const en: SlowContent = {
  title: "Slow processes, steered",
  description: "A crop in the field, strawberries in a greenhouse, a planted tank: what you do today shows weeks later. How Nexus Edge and the AI steer processes whose results come slowly - with a camera, the numbers and a plan.",
  eyebrow: "Solutions / Slow processes",
  lead: "A crop in the field, strawberries in a greenhouse, a planted tank. What you do today shows in three weeks - when it is too late to fix. This is how Nexus Edge and the AI steer processes whose results come slowly.",
  toc: { story: "The story", why: "Why it goes wrong", solution: "The solution", analysis: "The analysis", steering: "Steering", platform: "Nexus Edge", more: "Other slow processes" },
  story: [
    {
      picture: "farm",
      side: "right",
      caption: "What now?",
      title: "The farm",
      text: [
        "A crop in the field, strawberries in the greenhouse. The crop needs feeding and watering, the pests need watching. The greenhouse has its automation: fertiliser and water dosed by itself, light programmes for each phase of growth.",
        "The spend is high, and a wrong decision costs the harvest. Only it doesn't show at once - it shows in weeks, when there is nothing left to save.",
      ],
    },
    {
      picture: "tank",
      side: "left",
      caption: "Why? And what now? Too late...",
      title: "The planted tank",
      text: [
        "A story that happens a thousand times a day. Someone sets up a planted tank, plants it, adds the fish. The plants start growing - perhaps not quite as hoped, but growing. Everyone is happy.",
        "Some weeks later the growth stops. The plants start to fade, then to die. Why? The light, the fertiliser, the CO2 - one of them was dosed wrong, and long ago.",
      ],
    },
  ],
  sections: [
    {
      id: "why",
      eyebrow: "Why it goes wrong",
      title: "Slow, inert, and hard to see",
      lead: "The problem is not a lack of care. It is in the nature of the process.",
      cards: [
        { title: "Speed", text: "Growth is so slow that comparing before and after is hard: the change of a day is smaller than the difference between two photos." },
        { title: "Inertia", text: "What we do now shows later. By the time the effect is visible, three more decisions have been made on top of it." },
        { title: "Many causes at once", text: "Light, nutrients, CO2, temperature, water - change two of them together and no one can tell which one worked." },
        { title: "Noise", text: "A cloudy week, a warm spell, a missed dose: the day-to-day swings hide the trend that matters." },
        { title: "The human eye", text: "No one sees a five per cent change in leaf area, or judges a month of their own decisions fairly. People are good at noticing a crisis - not at measuring a trend." },
      ],
    },
    {
      id: "solution",
      eyebrow: "The solution",
      title: "A camera, the AI, the analysis - and the result in numbers",
      lead: "If the eye can't measure it, measure it differently: the same frame every day, numbers taken from it, a judgement put in words.",
      picture: "drone",
      text: [
        "In the field - a drone with a camera flies the same route and sprays where the analysis points. In the greenhouse - cameras on a rail along the ridge, and the conveyor and the dosing already automated. In a tank - a camera on a tripod, looking at the same plants at the same moment of the light programme.",
        "Each picture becomes a set of figures and a short report a person can read: what changed, whether it is progress or regress, what to do about it.",
      ],
    },
    {
      id: "analysis",
      eyebrow: "The analysis",
      title: "How the picture becomes numbers",
      lead: "An AI model with vision is good at judging and explaining - and poor at measuring exactly. So the analysis is a hybrid: computer vision measures, the AI judges.",
      picture: "timeline",
      steps: [
        { title: "One frame, every time", text: "The camera stays in one place at one zoom; a scale marker (a ruler, a square marker) and a colour card stand in every frame; the photo is taken at the same point of the light programme - the colours stay comparable." },
        { title: "The figures by computer vision", text: "The leaf area and the green cover, the share of yellow and brown, the height by the marker, the number and the size of the berries - measured, not guessed." },
        { title: "The judgement by the AI", text: "Spots, holes, the colour and the shape of the leaves, the stage of growth - in one structured answer (a fixed schema), compared with the target picture and the recent history." },
        { title: "The history as numbers", text: "The earlier states go to the model as a series of figures, not as a pile of photos - cheaper and more exact." },
        { title: "Calibration that holds", text: "A set of reference photos with known values is run regularly; one version of the model is pinned. If the references drift - a new model, a new light - the result is not trusted until they agree again." },
        { title: "The answer", text: "The current figures, a report on progress or regress, recommendations for the doses (or commands, if allowed), and a forecast of when the target will be reached." },
      ],
    },
    {
      id: "steering",
      eyebrow: "Steering",
      title: "Steering a process that answers in weeks",
      lead: "With slow feedback, the method matters more than the speed of reaction.",
      points: [
        "One change at a time, in small steps - then wait for the process's own response time before the next one.",
        "A control zone: part of a bed, a second tank, a corner of the greenhouse left as it was - so the effect of a change can be seen, not supposed.",
        "A plan for weeks ahead, not for a day: the target, the path to it, the checkpoints where the figures are compared with the plan.",
        "The doses change within safety limits a person has set; in the safe mode each change waits for a person's confirmation.",
      ],
      quote: "The aim is not to react faster than the plants grow - it is to never be surprised by them.",
    },
    {
      id: "platform",
      eyebrow: "Nexus Edge",
      title: "The cameras, the doses and the AI on one platform",
      lead: "The analysis is only half of it. The other half is acting on it - and Nexus Edge runs both.",
      cards: [
        { title: "The gallery", text: "Every picture with its analysis: the boxes round what was found, the figures, the report - searchable by date, by object, by result." },
        { title: "The history", text: "The figures as time series beside the doses, the light and the water quality - the trend and its causes on one chart." },
        { title: "Reports and recommendations", text: "Daily and weekly reports in plain words; the recommended change with its reason - and the forecast to the target." },
        { title: "Adaptation", text: "The AI sees the history - the earlier decisions, their results and the mistakes - and builds the next decision on them." },
        { title: "The processes act", text: "The dosing pumps, the irrigation valves, the light programmes are on the same platform: a confirmed recommendation becomes a changed dose, logged with its author." },
        { title: "The AI within limits", text: "Off, Confirm or Auto - per area; the safety rules no command can break, whoever sends it." },
      ],
    },
    {
      id: "more",
      eyebrow: "Other slow processes",
      title: "The same approach, far beyond farms and aquariums",
      groups: [
        {
          title: "Plants and animals",
          items: [
            { title: "Vertical farms and hydroponics", text: "Growth, colour and tip burn by camera; the nutrient solution and the light steered by the figures." },
            { title: "Livestock and poultry", text: "Weight estimated from the camera, behaviour and activity - a change in a herd seen days before it becomes a problem." },
            { title: "Beehives", text: "The activity at the entrance through the season - a weak colony noticed early." },
          ],
        },
        {
          title: "Aquariums",
          items: [
            { title: "Algae, early", text: "The first signs of algae on the glass and the leaves - long before they take over." },
            { title: "The CO2 drop checker", text: "Its colour read from the camera - a second, independent check of the CO2." },
            { title: "The fish", text: "Spots, the fins, the feeding - a change in health seen by the trend, not by chance." },
          ],
        },
        {
          title: "Energy and buildings",
          items: [
            { title: "Dirt and snow on the panels", text: "Seen by a camera, and the solar forecast corrected - the energy plan stays right." },
            { title: "The building's thermal inertia", text: "The heating plans with the hours the rooms keep their warmth - the cheapest hours used, the comfort kept." },
            { title: "Wear and clogging", text: "A filter clogging, a pump wearing - the trend gives the date of the service before the failure." },
          ],
        },
        {
          title: "Production",
          items: [
            { title: "Concrete curing", text: "Cracks and the surface watched as the concrete sets - with the temperature and the humidity beside them." },
            { title: "Paint and coating quality", text: "The finish checked by camera in the line - a drift in the process caught before a batch is spoiled." },
            { title: "Fermentation", text: "The foam, the colour, the temperature - a slow chemical process with its own plan and checkpoints." },
          ],
        },
      ],
    },
  ],
  cta: {
    title: "See it on a real tank",
    lead: "The demo's planted tank runs with its light, CO2, dosing and probes - and the pages for aquarium makers show each of them in detail.",
    aquarium: "The aquarium in the demo",
    pages: "Aquarium systems",
  },
};
