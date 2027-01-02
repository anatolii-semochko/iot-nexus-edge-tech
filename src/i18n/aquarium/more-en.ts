import type { AqMore } from "./types";
import { articlesEn, articlesMetaEn } from "./articles-en";
import { EQUIPMENT } from "./equipment";
import { SYSTEM } from "./system";
import { AUTONOMY } from "./autonomy";

// The calibration pages, the light setup guide and the processes with the demo's popups
// (the user, 2026-11-01). Facts from rasbora-aquarium (the wizards, the light control).
export const moreEn: AqMore = {
  calibration: {
    eyebrow: "Calibration",
    title: "Every sensor the control rests on - calibrated and checked",
    lead: "A control system is as good as its numbers. Every calibration is a guided procedure in the aquarium's Service popup: each step says what to do with your hands, the system waits for a stable reading, stores the result and reminds you when it is due again.",
  },
  guides: {
    eyebrow: "Setup guide",
    title: "Guides",
    lead: "",
  },
  articles: articlesMetaEn,
  groups: { guide: "Guides", service: "Services", calibration: "Calibration", article: "Articles" },
  equipment: EQUIPMENT.en,
  stubLabel: "Calculator - coming soon",
  systemLabel: "How the system is built",

  pages: [
    SYSTEM.en,
    AUTONOMY.en,
    ...articlesEn,
    {
      slug: "light-setup",
      group: "guide",
      title: "Setting up the light: from the fixture to Wh per day",
      short: "Choosing the LED fixture and its channels, the channels' limits, spectrum profiles, day curves, day / week / month / year profiles, the daily Wh target.",
      lead: "The whole path of the light - from the physical LEDs over the tank to the one number the owner sets: the light's energy per day. Every layer has its own editor, every layer shows what it can deliver.",
      sections: [
        {
          title: "1. The fixture and its channels",
          text: [
            "The light control node drives up to eight main channels and four external ones. A main channel is one independently driven group of LEDs - a color, a plant spectrum, a white - with its own power driver and its own power sensor. The node holds the channel's watts with feedback (constant power), so any LED string works: the number the system sets is the power the LEDs really draw, whatever their voltage and ageing.",
          ],
          points: [
            "Choose a fixture with independent channels: spectrum control needs them - a fixture with one dimmer gives only a curve, not a spectrum",
            "Know each channel's maximum power: it is the channel's ceiling in every calculation",
            "Leave headroom: the Max Total of the templates (below) must stay above the day's target - with too weak a fixture the spectrum shifts at the peak, and the system says so",
            "Mark which channels feed the plants (Plant) - plant light is counted apart from the total",
            "The external channels (0 - 100 %, applied at once) take an extra light, a moon light or the room's light",
          ],
        },
        {
          title: "2. The channels in the system",
          points: [
            "Per main channel: name, color, maximum power (W), Plant, enabled",
            "Per external channel: name, color",
            "Power check: tolerance %, the error's grace time, the check interval - the measured watts against the commanded",
            "Messages: which message group the light panel reacts to with its warnings and errors",
          ],
        },
        {
          title: "3. Spectrum profiles",
          text: [
            "A spectrum profile (template) is the share of each channel plus the power it is drawn at - Sunny Day, Overcast, Sunrise, Moonlight, Tropical Sun... The table shows each profile's power (all / plant), its energy per day and its Max Total - the largest daily energy it can be scaled to before a channel hits its ceiling and the spectrum would shift.",
          ],
          shot: { name: "aq-light-spectrum", caption: "Main Light - Spectrum Profiles: the “Partly Cloudy” editor open - each channel's share and power" },
        },
        {
          title: "4. Day curves",
          text: [
            "A day curve is the shape of the day: the power at each step (30 or 60 minutes) from dawn to night - a long summer day, a short winter one, a plant-growth day, a natural day with a midday peak. Smooth turns the steps into a smooth line; Step keeps them as they are. Each curve shows its peak, its energy and its Max Total.",
          ],
          shot: { name: "aq-light-curves", caption: "Main Light - Day Curves: the “High Light” editor open - the power at every step of the day" },
        },
        {
          title: "5. Day profiles - and the seasons",
          text: [
            "A day profile joins them: the periods of the day, each with its spectrum profile and its curve - a sunrise in warm light, a day in full spectrum, an evening, a moonlit night. Week profiles say which day profile each weekday gets, month profiles which week, year profiles which month - so the seasons follow without anyone touching the settings. Every light keeps its own library.",
          ],
          shot: { name: "aq-light-day", caption: "Main Light - Day: the “Summer Day” editor open - the day's periods, the spectrum and the curve" },
        },
        {
          title: "6. The target: Wh per day",
          text: [
            "The day's energy is set once, as a number, in Service -> Settings -> Parameters. Whatever template is active - a curve, a profile, a week, a year - its shape and spectrum are scaled to that number: the table of every channel's watts for every minute of the day (DMCTW) is recomputed from it. Change the curve or the season - the dose stays. Change the dose - only then the tank gets more or less light.",
          ],
          points: [
            "Start from what the tank gets today: the Total of the current template is its present daily energy",
            "Change the dose in steps, like a fertilizer dose - and move the fertilizers with it",
            "When a template cannot reach the target without a channel hitting its ceiling, the system says it - choose another template or lower the target",
          ],
          shot: { name: "aq-settings-parameters", caption: "Service - Settings - Parameters: the light's Wh a day next to the fertilizer bottles, the cartridges, the CO2 cylinder and the temperature" },
        },
        {
          title: "7. The control screen",
          steps: [
            "Choose the active template: its kind (day curve, spectrum, day, week, month or year profile) and the item",
            "Smooth or Step - how the table is computed",
            "The screen shows AUTO / MANUAL, the target Wh/D, today's peak (plant / all), the power now (plant / all) and the day's chart with the moment now",
            "The fast test plays the whole day in 10 seconds or more on the real light - to see a new curve before it runs a day",
            "On the light's panel: the auto button, and the manual one - a short press steps through the templates, a long press switches the list",
          ],
          shot: { name: "aq-light-control", caption: "Main Light - Control: the active template, the day's target, peak and power now, the day's chart" },
        },
        {
          title: "8. What the numbers mean",
          points: [
            "Max - the peak power (W) a template can ever demand",
            "Plant / Total - the energy (Wh) per day from the plant channels / from all channels, each channel clamped to its own ceiling",
            "Max Total - the largest daily energy the template takes by uniform scaling without changing its spectrum",
            "For a week, a month, a year: the tightest day counts, not the average - the target must be safe for every day",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/light/",
    },
    {
      slug: "calibration",
      group: "calibration",
      title: "Calibration - overview",
      short: "Which devices need calibrating, how often, and how the system reminds you.",
      lead: "A sensor drifts with time, and a pump's tube wears out. Calibration brings their numbers back to the truth. The system reminds you when it is time, leads you step by step and writes down the result.",
      sections: [
        {
          title: "What is calibrated",
          text: [
            "Every calibration has its own page: what it is for, how to do it and what it gives.",
          ],
          cards: [
            { label: "Probes: pH, EC, NO3, NH4, O2", text: "With reference solutions, one or two points", page: "calibration-probes", pic: "cl-probes" },
            { label: "The flow curve", text: "The pump from zero to full against the flow meter", page: "calibration-flow", pic: "cl-flow" },
            { label: "Fertilizer bottle levels", text: "The height in a bottle turned into milliliters", page: "calibration-bottles", pic: "cl-bottles" },
            { label: "Dosing pumps", text: "How much each pump really gives per second", page: "calibration-pumps", pic: "cl-pumps" },
            { label: "Cross-checks with external instruments", text: "Sensors against an instrument you trust - in development", page: "calibration-cross-checks", pic: "cl-cross" },
          ],
        },
        {
          title: "How the system keeps them current",
          text: [
            "All of them are in one place: Service -> Calibration. A card for each shows whether it has been done, when, and whether it is time again; for a probe - who did it too.",
          ],
          points: [
            "It reminds you by itself. By default: pH every 30 days, EC 60, NO3 and NH4 14, oxygen 90. You can change the intervals",
            "It doubts. If your drop test disagrees with the probe, the system shows both numbers and asks for a calibration",
            "What has never been calibrated stands first in the maintenance list",
            "While you calibrate, the processes don't use that probe: no false alarms",
            "You can practise in the demo: on a simulated node the wizard does the person's part too",
          ],
          shot: { name: "aq-service-calibration", caption: "Service - Calibration: a card per calibration with its status and the last date" },
        },
      ],
    },
    {
      slug: "calibration-probes",
      group: "calibration",
      title: "Probes: pH, EC, NO3, NH4, O2",
      short: "The wizard leads you through the reference solutions and says itself when the reading is stable.",
      lead: "A probe is checked in a solution whose value is known exactly. The wizard tells you what to do next, waits until the reading settles and works out the correction.",
      sections: [
        {
          title: "Why two points",
          text: [
            "A probe can be wrong in two ways. Either it shows too much or too little by the same amount everywhere - that is the offset. Or the error grows along the scale - that is the slope.",
            "One solution shows only the offset. Two solutions show both, so pH, NO3 and NH4 are calibrated at two points. For conductivity and oxygen one is enough.",
          ],
        },
        {
          title: "The procedures",
          text: [
            "Rinse the probe with distilled water before every solution. \"Stable\" is how far the readings may differ for the wizard to accept them.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "pH - two points", text: ["A glass electrode. First the pH 7.00 buffer, then pH 4.01. Stable: within 0.02 pH."] },
            { title: "EC - one point", text: ["A conductivity cell. The 1413 µS/cm standard at about 25 °C; no air bubbles on the cell. Stable: within 5 µS/cm."] },
            { title: "NO3 - two points", text: ["An ion-selective electrode. Let it stand in the weak standard first; then 10 and 100 mg/L. Stable: within 0.6 mg/L."] },
            { title: "NH4 - two points", text: ["An ion-selective electrode. 1, then 10 mg/L; don't touch the membrane. Stable: within 0.02 mg/L."] },
            { title: "O2 - one point", text: ["In air, not in a solution: a dry membrane in air saturated with moisture is 100 %. Stable: within 1 %."] },
          ],
        },
        {
          title: "The wizard step by step",
          steps: [
            "Open Service -> Calibration and press Calibrate on the probe's card. The wizard names the solutions and says what the system will do meanwhile.",
            "Take the probe out of the tank, rinse it and press Begin.",
            "Put it into the first solution. The reading refreshes every 2 seconds.",
            "Wait. When five readings in a row agree, the reading is stable - press Record.",
            "Do the same with the second solution.",
            "Look at the correction and press Save. It is stored with the date and your name.",
          ],
          shot: { name: "aq-cal-ph", caption: "The pH wizard: two reference points; the process ignores the probe and keeps CO2 closed meanwhile" },
        },
        {
          title: "Meanwhile in the system",
          text: [
            "A probe in a buffer shows the buffer, not your tank. So the system doesn't listen to it until you finish - up to 30 minutes.",
          ],
          points: [
            "While you calibrate pH, the CO2 valve stays closed, and the reason is on the screen",
            "Water Quality shows no value, so no alarm goes off",
            "Save or Cancel - and the probe is back at work",
            "The correction is stored with the calibration; applying it in the node itself is the firmware's task",
          ],
        },
        {
          title: "Manual tests as a check",
          text: [
            "A drop test is a second opinion. Enter its result - KH, pH, NO3, NH4 or another - and the system keeps it with the date and your name.",
            "If the test is under 6 hours old and differs noticeably from the probe, the system asks for a calibration and shows both numbers: \"pH reads 6.8, test 7.1\".",
          ],
        },
      ],
    },
    {
      slug: "calibration-flow",
      group: "calibration",
      title: "The flow curve",
      short: "In 3 minutes the pump runs from zero to full, and the system remembers what flow each percent of power gives.",
      lead: "How many liters an hour does the pump give at 40 % of its power? It depends on your pipes, elbows and filters. The system measures it itself - and then knows how to hold the flow and when a filter is clogged.",
      sections: [
        {
          title: "The procedure",
          steps: [
            "Clean the filters: the curve must show the clean loop.",
            "Turn the bypass valve to the path you are calibrating.",
            "Press Start. The pump stops until the water settles.",
            "The pump runs from 0 to 100 %. You see the progress and can cancel.",
            "The system stores the flow for every percent of power.",
            "Is there an optional filter pack? Turn the valve, mark the pack as in line and start again: that path has a curve of its own.",
          ],
        },
        {
          title: "Settings",
          text: [
            "The values are already filled in; most tanks need no change.",
          ],
          points: [
            "Sweep length - how long the pump takes from 0 to 100 %: 3 minutes",
            "Flow meter lag - how late the sensor shows the flow: 4 seconds. The readings are shifted by this time",
          ],
          shot: { name: "aq-cal-flow", caption: "Calibration - Flow curve: the sweep length, the meter's lag, a curve per filter path" },
        },
        {
          title: "What it gives",
          points: [
            "A steady flow. The pump goes straight to the right power, then corrects itself gently and doesn't swing",
            "Clogging in percent. If 1400 L/h flowed at this power through a clean filter and now it is 980, the filter is 30 % clogged. You see ahead when to clean it",
            "The pump's real maximum - not the one on the box",
            "No half curves. If the system restarts during the calibration, it is cancelled, and you are told to start again",
          ],
        },
      ],
    },
    {
      slug: "calibration-bottles",
      group: "calibration",
      title: "Fertilizer bottle levels",
      short: "You add portion after portion, and the system learns how many milliliters are behind each height.",
      lead: "The sensor in a bottle measures height, and you need milliliters. So you fill the bottle in equal portions, and the system remembers the level after each one.",
      sections: [
        {
          title: "Why the height is not enough",
          text: [
            "A bottle is rarely an even cylinder. Where it narrows, the same portion raises the level higher.",
            "So the system doesn't work the volume out by a formula. It keeps a table for each bottle: this height - this many milliliters.",
          ],
        },
        {
          title: "The procedure",
          steps: [
            "Choose the bottles - several can go at once.",
            "Set the portion: 50 ml by default.",
            "Empty the bottles and press \"Bottles are empty - start\". That is the first point.",
            "Pour one portion into each bottle and record it. Repeat until they are full.",
            "Finish. Between the points the system works the volume out itself.",
          ],
          shot: { name: "aq-cal-levels", caption: "Calibration - Bottle levels: channels, the portion, the empty point first" },
        },
        {
          title: "What it gives",
          points: [
            "The milliliters in every bottle, how many days they will last, and a warning in good time",
            "A check every day: did the level drop by as much as the pump gave? A difference over 5 % is a warning, over 10 % an error",
            "You refill a bottle, and the system notices it itself: the level has jumped up",
            "Checked in simulation: with a table of five points a 2000 ml bottle read 1996 ml",
          ],
        },
      ],
    },
    {
      slug: "calibration-pumps",
      group: "calibration",
      title: "Dosing pumps",
      short: "The system pumps a full bottle empty and works out each pump's real rate.",
      lead: "A dose is time: the pump runs for so many seconds and gives so many milliliters. For the dose to be exact, the system must know how much this very pump gives per second. It finds out with the bottle's level sensor - no measuring cylinder needed.",
      sections: [
        {
          title: "Why measure every pump",
          text: [
            "A dosing pump pushes the liquid by squeezing a soft tube. The tube wears, and the pump gives less and less.",
            "The voltage matters too. So two identical pumps can dose differently, and one pump - differently in a year.",
          ],
        },
        {
          title: "The procedure",
          steps: [
            "Calibrate the bottle levels first: the pump is measured by them.",
            "Choose the pumps. By default they run for 30 seconds and rest for 10.",
            "Fill the bottles to the top - with water, not fertilizer: all of it goes into the tank.",
            "Press \"Bottles are full - start\". The pumps work until the sensors show the bottles empty.",
            "The system divides the bottle's volume by the pumping time and stores the rate of each pump.",
          ],
          shot: { name: "aq-cal-pumps", caption: "Calibration - Dosing pumps: pulses and pauses until each bottle is empty; level calibration recommended first" },
        },
        {
          title: "What it gives",
          points: [
            "Exact doses: the milliliters you set are divided by the pump's real rate - that is how long it will run",
            "In simulation the error stayed within 1 % on five pumps at once",
            "The water pumped during a calibration is not counted as a dose",
          ],
        },
      ],
    },
    {
      slug: "calibration-cross-checks",
      group: "calibration",
      title: "Cross-checks with external instruments",
      short: "How to check the sensors that have no reference solution: pressure, water meter, temperature, CO2, light.",
      lead: "There is no reference solution for pressure or power. But an instrument you trust is often right beside: a manometer, a thermometer, the building's water meter. Compare them - and you will know whether to believe the sensor.",
      sections: [
        {
          title: "What is cross-checked",
          text: [
            "The correction is either an offset - add or subtract the same number - or a factor to multiply by.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "Supply pressure", text: ["With the manometer of the building's water supply or of the filter. An offset."] },
            { title: "Fresh-water meter", text: ["With the building's meter or a vessel of a known volume. A factor."] },
            { title: "Water and room temperature", text: ["With a reference thermometer. An offset."] },
            { title: "CO2 cylinder pressure", text: ["With the regulator's high-pressure gauge."] },
            { title: "Bubble counter", text: ["Count the bubbles yourself for a minute."] },
            { title: "The light's power", text: ["With a wattmeter on the channel."] },
            { title: "Level switches", text: ["Lift the float by hand: the alarm must go all the way, up to stopping the water."] },
          ],
        },
        {
          title: "The procedure",
          text: [
            "The Calibration tab can't do this yet: we are working on it. For now the comparison is made by hand, and this is how it will work in the system:",
          ],
          steps: [
            "Read the instrument and the sensor at the same moment.",
            "Enter the instrument's value. For a meter - the volume of the vessel or the difference of its readings.",
            "The system will store the correction with the date and your name and remind you about the next check.",
          ],
        },
      ],
    },
  ],

  extra: {
    filtration: [
      {
        title: "In the interface",
        text: ["The filters are described in Service -> Profile: their number, kind, media volume, efficiency, permanent or optional - the simulation, the flow curves and the scene follow it."],
        shot: { name: "aq-service-profile", caption: "Service - Profile: the aquarium, the tank, fish and plants, the filters" },
      },
    ],
    heating: [
      {
        title: "Setting it up",
        steps: [
          "Service -> Settings -> Parameters: the target temperature and its tolerance, the gauge's scale, the warning and error zones",
          "Service -> Settings -> Schedules: when heating may run (all day by default)",
          "Service -> System: what stops the heater - no flow, a low level, overheating, a failed sensor",
        ],
        shot: { name: "aq-settings-parameters", caption: "Service - Settings - Parameters: the temperature's target, scale and zones" },
      },
    ],
    aeration: [
      {
        title: "Setting it up",
        steps: [
          "Service -> Settings -> Schedules: the aeration windows (at night, by default)",
          "Service -> Control: AUTO on the Aeration card switches to the O2 mode when a DO probe is there",
          "Service -> System: the emergency O2 threshold that forces aeration on",
        ],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: every service's schedule in one table" },
      },
    ],
    co2: [
      {
        title: "Setting it up",
        steps: [
          "Service -> Control: AUTO on the CO2 card - by pH; off - by schedule",
          "Service -> Settings -> Schedules: the window - e.g. from 60 minutes before the light comes on to 60 minutes before it goes off",
          "Service -> Settings -> Parameters: the cylinder's warning and error pressures, the pH zones",
          "Service -> System: the fish-safety thresholds - O2 low for CO2, pH too low",
        ],
        shot: { name: "aq-service-devices", caption: "Service - Devices: every device of the aquarium's modules, switched on and off one by one" },
      },
    ],
    fertilizers: [
      {
        title: "Setting it up",
        steps: [
          "Service -> Dosing: the daily norm of each channel in ml - the days a full bottle lasts are shown next to it",
          "The pause between channels - so that, for example, Fe and P never mix at once",
          "Service -> Settings -> Schedules: a time, or minutes before the light comes on",
          "Service -> Settings -> Parameters: the bottles' reserve thresholds",
          "Service -> Calibration: the bottle levels first, then the pumps",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: the fertilizers' daily norms and the pause between channels" },
      },
    ],
    "water-quality": [
      {
        title: "In the interface",
        text: ["Every probe the aquarium's nodes register has its calibration card; the manual tests and their intervals are in Service -> Settings -> Parameters."],
        shot: { name: "aq-service-calibration", caption: "Service - Calibration: the probes, the flow curve, the bottles and the pumps" },
      },
    ],
    light: [
      {
        title: "In the interface",
        text: ["The whole setup - from the fixture's channels to the daily Wh - is the light setup guide."],
        shot: { name: "aq-light-control", caption: "Main Light - Control: AUTO, the day's Wh, peak and power now, the day's chart" },
      },
    ],
    maintenance: [
      {
        title: "In the interface",
        text: ["The Maintenance card opens Service -> Control: save the normal state, choose the period, Start. The Devices tab switches any device off physically for the work."],
        shot: { name: "aq-service-control", caption: "Service - Control: the Maintenance card first, then every service" },
      },
    ],
  },
};
