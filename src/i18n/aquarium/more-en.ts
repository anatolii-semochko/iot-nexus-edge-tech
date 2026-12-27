import type { AqMore } from "./types";
import { articlesEn, articlesMetaEn } from "./articles-en";
import { EQUIPMENT } from "./equipment";
import { SYSTEM } from "./system";
import { AUTONOMY } from "./autonomy";

// The calibration pages, the light setup guide and the processes with the demo's popups
// (the user, 2026-11-01). Facts from nexus-edge-aquarium (the wizards, the light control).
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
      short: "One tab for every calibration the tank's equipment needs, with its status, the last date and who did it.",
      lead: "Service -> Calibration shows a card for every calibration the aquarium's nodes register: the probes, the circulation's flow curve, the fertilizer bottles' levels, the dosing pumps. A card shows its status - never, due, partly, calibrated, in progress - the last date and, for a probe, who calibrated it.",
      sections: [
        {
          title: "What is calibrated",
          points: [
            "Probes: pH, conductivity (EC), nitrate NO3, ammonium NH4, dissolved O2 - with reference solutions",
            "The flow curve: the circulation pump against the flow meter, for each filter path",
            "Bottle levels: the level sensors of the fertilizer bottles, in ml",
            "Dosing pumps: the real rate of every peristaltic pump, ml/s",
            "Cross-checks with external instruments: the supply pressure, the water meter, the temperatures, the CO2 line, the light's power sensors",
          ],
          shot: { name: "aq-service-calibration", caption: "Service - Calibration: a card per calibration with its status and the last date" },
        },
        {
          title: "How the system keeps them current",
          points: [
            "Reminders by interval - \"probe calibration due\", \"manual tests due\" - in the maintenance list",
            "A manual test that disagrees with its probe asks for a calibration with both numbers",
            "Missing calibrations show as warnings and come first in the maintenance list",
            "During a calibration the processes do not use what is being calibrated: no false alarms, no control on a probe in a buffer",
            "On a simulated node the wizard also does the person's part in the model - the whole procedure can be tried in the demo",
          ],
        },
      ],
    },
    {
      slug: "calibration-probes",
      group: "calibration",
      title: "Probes: pH, EC, NO3, NH4, O2",
      short: "A step-by-step wizard with reference solutions; a reading is taken when it is stable; offset and slope.",
      lead: "Each probe has its own procedure - the reference points, the tolerance, what to do with the probe between them. The wizard leads through it and decides itself when a reading is stable.",
      sections: [
        {
          title: "The procedures",
          points: [
            "pH - glass electrode, two points: rinse with distilled water, pH 7.00 buffer (the offset), rinse, pH 4.01 buffer (the slope); stable within 0.02 pH",
            "EC - conductivity cell, one point: 1413 µS/cm standard at about 25 °C; no air bubbles on the cell; within 5 µS/cm",
            "NO3 - ion-selective electrode, two points: 10 then 100 mg/L, conditioned in the low standard first; within 0.6 mg/L",
            "NH4 - ion-selective electrode, two points: 1 then 10 mg/L; do not touch the membrane; within 0.02 mg/L",
            "O2 - one point in air: a dry membrane in water-saturated air = 100 %; within 1 %",
          ],
        },
        {
          title: "The wizard step by step",
          steps: [
            "Open Service -> Calibration and press Calibrate on the probe's card - the intro says the points and what the process does meanwhile",
            "Take the probe out of the tank and rinse it - Begin",
            "Put it into the first solution - the live reading is polled every 2 seconds",
            "When five readings in a row stay within the tolerance, the reading is stable - Record",
            "The next solution, the same way",
            "The summary: the offset, and the slope with two points - Save stores it with the date and the author",
          ],
          shot: { name: "aq-cal-ph", caption: "The pH wizard: two reference points; the process ignores the probe and keeps CO2 closed meanwhile" },
        },
        {
          title: "Meanwhile in the system",
          points: [
            "The process that owns the probe ignores it for the session (up to 30 minutes)",
            "pH: the CO2 valve stays closed with the reason \"pH probe calibration\"",
            "Water quality publishes no value - no zone alarms",
            "Cancel or Save brings the probe back into control",
            "The correction is kept for the node's firmware to apply at the source",
          ],
        },
        {
          title: "Manual tests as a check",
          text: ["A drop test (KH, pH, NO3, NH4 and others) is recorded with its date and author. When a test less than 6 hours old differs from its probe beyond a tolerance, the system asks for a calibration with both numbers - \"pH reads 6.8, test 7.1\"."],
        },
      ],
    },
    {
      slug: "calibration-flow",
      group: "calibration",
      title: "The flow curve",
      short: "The circulation pump swept 0 - 100 % against the flow meter; one curve per filter path; the base of the flow control and the clogging.",
      lead: "The flow curve says how many liters an hour the loop gives at every percent of the pump's power with clean filters. The flow control starts from it, and the bio-filter's clogging is measured against it.",
      sections: [
        {
          title: "Settings",
          points: [
            "Sweep length - how long the sweep 0 - 100 % takes (3 minutes by default)",
            "Flow meter lag - the pump's ramp plus the sensor's update interval (4 s by default): the readings are shifted by it",
            "The filter path: the bio-filter alone, or with the optional pack in line - a curve each",
          ],
          shot: { name: "aq-cal-flow", caption: "Calibration - Flow curve: the sweep length, the meter's lag, a curve per filter path" },
        },
        {
          title: "The procedure",
          steps: [
            "Clean the filters - the curve is the clean reference",
            "Set the bypass valve for the path being calibrated",
            "Start - the pump stops until the flow settles",
            "The pump sweeps 0 - 100 %; the progress is shown, the run can be cancelled",
            "The curve is stored: L/h for every 1 % of power",
            "For the second path - turn the bypass valve, mark the pack in line, start again",
          ],
        },
        {
          title: "What it gives",
          points: [
            "The flow loop: feed-forward from the curve, then a slow correction - no hunting",
            "Clogging = 1 - flow / curve(power) - a number per day and a trend to the next cleaning",
            "The pump's real maximum - the flow gauge's scale",
            "A calibration interrupted by a restart is cancelled - a half curve is never stored",
          ],
        },
      ],
    },
    {
      slug: "calibration-bottles",
      group: "calibration",
      title: "Fertilizer bottle levels",
      short: "Empty bottles, then a set portion poured in step by step - a non-linear table per bottle, in ml.",
      lead: "A level sensor gives a raw number, and a bottle is rarely a perfect cylinder. The calibration turns the raw number into milliliters for each bottle, point by point.",
      sections: [
        {
          title: "The procedure",
          steps: [
            "Choose the channels to calibrate - several bottles go in one run",
            "Set the portion (50 ml by default)",
            "Empty the chosen bottles - \"Bottles are empty - start\": the empty point is stored",
            "Pour one portion into each bottle and record - again and again, up to full",
            "Finish - each bottle has its own table, interpolated between the points",
          ],
          shot: { name: "aq-cal-levels", caption: "Calibration - Bottle levels: channels, the portion, the empty point first" },
        },
        {
          title: "What it gives",
          points: [
            "Each bottle's content in ml; days left by the daily norm; a reserve warning",
            "The daily check: the level's drop since the last refill against the ml dosed - beyond 5 % a warning, beyond 10 % an error",
            "A refill is recognized by itself - the level jumps up",
            "Checked in simulation: a 5-point table read 1996 ml in a 2000 ml bottle",
          ],
        },
      ],
    },
    {
      slug: "calibration-pumps",
      group: "calibration",
      title: "Dosing pumps",
      short: "Full bottles pumped empty in pulses - the real rate of each pump, ml/s.",
      lead: "A peristaltic pump's rate depends on its tube, its age and its voltage. The system measures it with the bottle's own level sensor - no measuring cylinder needed.",
      sections: [
        {
          title: "The procedure",
          steps: [
            "Calibrate the bottle levels first - the pump's calibration reads them",
            "Choose the channels; set the pulse (30 s) and the pause (10 s)",
            "Fill the chosen bottles to 100 % - with water: it is pumped into the tank",
            "\"Bottles are full - start\": the pumps run in pulses until each bottle's sensor shows it empty",
            "The rate = the bottle's volume / the effective pumping time; stored per pump",
          ],
          shot: { name: "aq-cal-pumps", caption: "Calibration - Dosing pumps: pulses and pauses until each bottle is empty; level calibration recommended first" },
        },
        {
          title: "What it gives",
          points: [
            "Each dose is one timed window: the ml of the norm divided by the pump's real rate",
            "In simulation, measured within 1 % of the truth on five channels at once",
            "Calibration pumping is never counted as dosed",
          ],
        },
      ],
    },
    {
      slug: "calibration-cross-checks",
      group: "calibration",
      title: "Cross-checks with external instruments",
      short: "The supply pressure, the water meter, the temperatures, the CO2 line, the light's power sensors - against a trusted instrument.",
      lead: "Some sensors have no reference solution - but there is usually a trusted instrument next to them. A cross-check compares the sensor with it and stores a correction, the same way a probe calibration does.",
      sections: [
        {
          title: "What is cross-checked",
          points: [
            "Supply pressure - against the manometer of the building's water supply or the filter's own gauge: an offset",
            "The fresh-water meter - against the building's water meter or a measured vessel filled through it: a factor",
            "Water and room temperatures - against a reference thermometer: an offset",
            "The CO2 cylinder's pressure - against the regulator's high-pressure gauge",
            "The bubble counter - against bubbles counted by eye for a minute",
            "The light's power sensors - against a wattmeter on the channel",
            "The level switches - lifting the float: the alarm path checked from the sensor to the stop",
          ],
        },
        {
          title: "The procedure",
          steps: [
            "Read the trusted instrument and the sensor at the same moment - the system shows the sensor's live value",
            "Enter the instrument's value - for a meter: the volume of the vessel or the meter's difference",
            "The correction is stored with the date and the author; the reminders follow its interval",
          ],
        },
      ],
    },
  ],

  extra: {
    circulation: [
      {
        title: "In the interface",
        text: ["The Filtration card in Service -> Control shows the live flow and what holds the service - \"Flow not calibrated - run the flow calibration\" until the curve exists."],
        shot: { name: "aq-service-control", caption: "Service - Control: a card per service with its value, state and switches" },
      },
    ],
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
    "water-change": [
      {
        title: "Setting it up",
        steps: [
          "Service -> Dosing -> Water exchange: the daily exchange in % of the volume (e.g. 10 % of 800 L - 4 doses of 20 L)",
          "The minimum supply pressure - below it a dose is skipped",
          "The expected flow, L/min - it sets the dose's time limit (twice the expected time)",
          "Service -> Settings -> Schedules: the dose times",
          "Service -> Settings -> Parameters: the cartridges' warning and error thresholds",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: the water exchange and the fertilizers' daily norms" },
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
    uv: [
      {
        title: "Setting it up",
        text: ["The UV's window is one row of Service -> Settings -> Schedules; the lamp's resource is entered when it is replaced, from the maintenance list."],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: UV sterilizing among the other services" },
      },
    ],
    light: [
      {
        title: "In the interface",
        text: ["The whole setup - from the fixture's channels to the daily Wh - is the light setup guide."],
        shot: { name: "aq-light-control", caption: "Main Light - Control: AUTO, the day's Wh, peak and power now, the day's chart" },
      },
    ],
    safety: [
      {
        title: "In the interface",
        text: ["Service -> System is the matrix: a row per condition with its threshold, a column per service, a cell - Stop, Force on or Error. Service -> Settings -> Messages sets each value's and each rule's warning and error levels."],
        shot: { name: "aq-service-system", caption: "Service - System - Safety: conditions with thresholds against every service" },
      },
      {
        title: "Message levels",
        text: [],
        shot: { name: "aq-settings-messages", caption: "Service - Settings - Messages: the warning and error level of every value and every safety rule" },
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
