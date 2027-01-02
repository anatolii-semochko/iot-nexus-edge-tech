import type { AqDirection } from "./types";

// Circulation, water change, safety and UV - each page whole in one place (2027-01-02); the facts - rasbora-aquarium's
// control.ts, services.ts, safety.ts. The sections' pictures - pictures.ts.
export const servicesEn: Record<"circulation" | "water-change" | "safety" | "uv", AqDirection> = {
  "circulation": {
    slug: "circulation",
    title: "Circulation",
    short: "The pump holds the flow you set, and its power shows how clogged the filter is.",
    lead: "The pump drives the water through the filter and the heater and back into the tank. You set the flow in liters an hour, and the system holds it. From the effort it takes, the system sees whether the filter is clogging.",
    sections: [
      {
        title: "It holds the flow, not the power",
        text: [
          "A filter clogs little by little, and the same power moves less and less water. So the system watches the flow itself: it falls - the pump gets more power, it rises - less.",
        ],
        points: [
          "The pump speeds up and slows down smoothly: the node ramps it",
          "The system first takes the power from the calibrated curve, then corrects it bit by bit. So the flow doesn't jump",
          "No pump in your tank? That is fine too: it isn't on the screen either, and nothing reports it as broken",
        ],
      },
      {
        title: "Dirt, a tap or a fault: the flow tells",
        text: [
          "The system compares the flow with what the same power gave on a clean filter. The difference is the clogging.",
        ],
        points: [
          "The flow falls over weeks - dirt is gathering in the filter. The trend of the last 30 days shows when to clean it, and the date is in the maintenance list",
          "The flow changed within minutes - somebody turned a tap or switched in an extra filter. That is not dirt, and the system doesn't count it as dirt",
          "The pump runs but there is no flow - it has jammed or the loop is shut. The system says so at once",
        ],
      },
      {
        title: "No flow - the heater and the CO2 stop",
        text: [
          "In still water a heater overheats its own housing, and CO2 stays a gas. So without flow both switch off, whatever the schedule says.",
        ],
        points: [
          "UV and the fertilizers also wait until the water moves again",
          "Too little water in the tank - the pump stops as well, so it doesn't run dry",
          "You set the \"no flow\" threshold. It starts at 100 L/h",
          "The system tells you when the flow you set can't be reached, the curve isn't calibrated or the water stands still",
        ],
        links: [{ label: "All the safety rules", page: "safety" }],
      },
      {
        title: "Calibration in three minutes",
        text: [
          "The pump stops, waits for the water to settle and goes from zero to full power. The system remembers the flow each percent gives.",
          "Extra filters? They get a curve of their own. If the system restarts in the middle, it cancels the calibration and tells you: half a curve would mislead it.",
        ],
      },
      {
        title: "Choosing the pump",
        points: [
          "Take a DC pump with PWM control: only its speed can be changed smoothly. An AC pump works too, but it knows just \"on\" and \"off\".",
          "Put it after the filters that protect it and before the upflow filter, the heater and the reactor, whose resistance it has to overcome.",
          "Look at the head, not at the biggest number on the box. The pump gives that flow with no pipes at all; in a real loop only a part of it is left. How much - the calibration shows.",
        ],
        calc: "pump",
      },
      {
        title: "Which flow sensor to take",
        text: [
          "The sensor 13 stands right after the pump. There are two kinds.",
        ],
        points: [
          "With a paddle wheel - cheap, but dirt slowly brakes the wheel, and it needs cleaning",
          "Ultrasonic - nothing in the water, so nothing to maintain",
        ],
      },
      {
        title: "What to connect and what to set",
        partsGrid: "plain",
        parts: [
          { title: "Equipment", points: ["A circulation pump with PWM control", "A flow meter on RS-485 (Modbus RTU), read by the Aquarium Control node", "A pressure sensor at the filter's inlet"] },
          { title: "Settings", points: ["The flow to hold and the \"no flow\" threshold", "The pump's power and its rated maximum flow - until there is a calibration", "The schedule. At first the pump runs around the clock"] },
        ],
      },
      {
        title: "On the screen",
        text: [
          "Service -> Control, the Filtration card: the live flow and the reason if the service is waiting. With no curve yet, the card reminds you to calibrate.",
        ],
        shot: { name: "aq-service-control", caption: "Service - Control: a card for every service with its value, state and switches" },
      },
    ],
  },
  "water-change": {
    slug: "water-change",
    title: "Water change",
    short: "A little fresh water every day, measured to the liter. Something is wrong - the valve closes.",
    lead: "The system changes a part of the water every day by itself: small doses, at set hours, through a meter. No buckets and no lost weekend. And if something goes wrong, the water stops.",
    docs: "/docs/modules/aquarium/water/",
    sections: [
      {
        title: "A little every day, not a lot once a week",
        text: [
          "After a big change the water is suddenly different, and fish and plants have to adapt again. After a small one there is hardly any difference.",
        ],
        points: [
          "You set the share of the volume a day and the hours. For example, 10 % of 800 L is four doses of 20 L",
          "The system first suggests 02:00, 08:00, 14:00 and 20:00",
          "Daylight saving doesn't get in the way: a dose is neither lost nor given twice",
        ],
      },
      {
        title: "The meter measures every dose",
        text: [
          "The valve opens, and it closes as soon as the meter has counted the liters needed.",
        ],
        points: [
          "The valve is allowed to stay open only for a set time. If the link to the controller is lost, the node closes it by itself",
          "The system restarted in the middle of a dose? It closes the valve and records how much has run in. It never tops up blindly",
          "The service's card shows how much water has been changed today and how much is still to come",
        ],
      },
      {
        title: "What stops the water",
        text: [
          "The worst a water change can do is flood the floor. So several checks watch every dose.",
        ],
        partsGrid: "plain",
        parts: [
          { title: "Weak pressure", text: ["The mains pressure is below 1 bar - the dose is skipped."] },
          { title: "The meter stands still", text: ["The valve is open, but in 20 seconds the meter hasn't moved - there is no water, the dose stops."] },
          { title: "Too long", text: ["The dose takes twice the time it should - the valve closes."] },
          { title: "Too much water", text: ["The upper sensor is wet - the fresh water stops at once. This rule can't be switched off."] },
          { title: "Too little water", text: ["The level is low - maybe there is a leak. The system won't top up blindly."] },
          { title: "The valve lets water through", text: ["It is closed, yet more than half a liter has passed in 10 minutes - you get an error message."] },
        ],
        links: [{ label: "Safety and signaling", page: "safety" }],
      },
      {
        title: "Fresh water on the scheme",
        figure: { pic: "water-receive", alt: "The fresh water scheme: the mains inlet, the shut-off tap, the meter, three filters, the manual and the automatic valve, the flow sensor and the check valve", caption: "Fresh water: from the mains to the loop", layout: "full", legend: [16, 17, 22, 18, 19, 20, 21, 23] },
        points: [
          "The tap 19 is manual: fill an empty tank with it or change the water yourself.",
          "The valve 20 is automatic: the system opens it.",
          "The flow sensor 21 counts the liters, whichever of the two is open.",
          "The meter 22 is optional: it checks the sensor 21 and shows the total use.",
          "The check valve 23 keeps the tank's water out of the mains when the pressure there drops.",
          "The fresh water comes in after the biofilter, because cold and chlorine harm its bacteria, and before the heater, which warms it.",
          "You also need a pressure sensor and two level sensors: overflow and low water.",
        ],
      },
      {
        title: "Where the fresh water comes from",
        text: [
          "There are four usual ways and a fifth, which we chose: cartridge filters. They are in the next section.",
        ],
        partsGrid: "plain",
        parts: [
          { title: "Straight from the tap", text: ["The cheapest. But chlorine and chloramine get into the tank too."] },
          { title: "Prepared in advance", text: ["Left to stand or mixed. Full control, but the most handwork and space."] },
          { title: "Reverse osmosis", text: ["The purest. The salts have to be added back, part of the water goes down the drain, and the membrane needs care."] },
          { title: "A softener", text: ["It takes the hardness out. Its resin has to be restored with salt."] },
        ],
      },
      {
        title: "Three cartridges, each with its own liters",
        text: [
          "A mesh, a pleated and a carbon cartridge take out dirt, rust, chlorine and off-tastes. The water isn't perfect, but it is much better than from the tap, and there is almost no work.",
        ],
        points: [
          "The system counts the liters through each cartridge since the day it was replaced",
          "You see what share is left and how many days it will last",
          "Time to replace one - a warning comes. Each cartridge has its own threshold",
          "Replaced one? Press \"replaced\", and the count starts again for that one only",
        ],
      },
      {
        title: "Chloramine: ordinary carbon is not enough",
        text: [
          "Many waterworks add chloramine instead of chlorine: it lasts longer in the pipes. Ordinary carbon removes it poorly. Catalytic carbon does better if the water runs through it slowly.",
          "A water conditioner is simpler. The sensor 21 already counts the liters, and the dosing pumps 28 stand nearby: a free channel gives the conditioner by those liters. A water change has ended - the pump adds as much as that water needs. Filled by hand? The meter counted it too.",
          "One thing to mind: a small dose is too short for the pump, so it waits until more water comes in. Dilute the conditioner, and it goes in after every change.",
        ],
      },
      {
        title: "Settings",
        steps: [
          "Service -> Dosing -> Water exchange: what percentage to change a day",
          "In the same place: the lowest mains pressure. Below it a dose is skipped",
          "In the same place: the usual flow, L/min. From it the system knows how long a dose should take",
          "Service -> Settings -> Schedules: the hours of the doses",
          "Service -> Settings -> Parameters: when to warn about the cartridges",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: the water exchange and the daily fertilizer doses" },
      },
    ],
  },
  "safety": {
    slug: "safety",
    title: "Safety and signaling",
    short: "One table of rules for every service. Something is wrong - what is dangerous stops, and you hear about it.",
    lead: "A sensor shows danger - the system stops whatever could do harm and calls a person. The rules are in one table, and no schedule can get around them.",
    docs: "/docs/modules/aquarium/maintenance/",
    sections: [
      {
        title: "One table decides for every service",
        text: [
          "A row is what happened, a column is a service. Where they meet you see what the system does.",
        ],
        matrix: {
          caption: "What each rule does",
          levels: ["not concerned", "forces on or raises an alarm", "stops"],
          head: ["Filtration", "Heating", "Aeration", "Water change", "CO2", "Fertilizers", "UV"],
          rows: [
            { label: "Low water", cells: [2, 2, 0, 2, 2, 2, 2] },
            { label: "Overflow", cells: [0, 0, 0, 2, 0, 0, 0] },
            { label: "Water on the floor", cells: [0, 0, 0, 2, 0, 0, 0] },
            { label: "No flow", cells: [0, 2, 0, 0, 2, 0, 0] },
            { label: "O2 critically low", cells: [0, 0, 1, 0, 0, 0, 0] },
            { label: "O2 low for CO2", cells: [0, 0, 0, 0, 2, 0, 0] },
            { label: "pH too low", cells: [0, 0, 0, 0, 2, 0, 0] },
            { label: "Overheating", cells: [0, 1, 0, 0, 0, 0, 0] },
            { label: "Temperature sensor failed", cells: [0, 2, 0, 0, 0, 0, 0] },
          ],
          note: "Aeration is forced on: the fish have to breathe. Overheating raises an alarm: the heater's relay may be stuck, or the room is hot.",
        },
        points: [
          "The table shows only what your tank has: without an O2 probe its rows aren't there",
          "You change the thresholds, and the processes work by exactly those",
          "A rule can be switched off for a service that doesn't need it. An immersed heater, for one, needs no flow",
          "The most important rules can't be switched off: water on the floor, overflow, lack of O2, low pH, overheating and a failed temperature sensor",
        ],
      },
      {
        title: "A service waits for the one it depends on",
        text: [
          "Heating, UV and the fertilizers need filtration: the water has to move. CO2 needs the light as well.",
        ],
        points: [
          "Filtration is switched off - everything that depends on it is locked",
          "It is on, but the water stands still now - they wait and then go on by themselves",
          "The schedules don't match? The settings mark it: a service is planned for a time when the one it depends on isn't working",
        ],
      },
      {
        title: "Water where it does not belong",
        text: [
          "Water can get onto the floor in two ways, and each needs its own sensor.",
        ],
        points: [
          "The level sensor 24 is in the tank. The water has risen - so the drain is clogged. The fresh water stops at once",
          "The leak sensor 25 lies at the lowest point under the cabinet. It notices what the first one can't see: a leaking joint, a cracked filter, a hose that slipped off",
          "Water on the floor - fresh water stops at once and you get an alarm. This can't be switched off",
          "The circulation pump stops too if you choose so. An external filter leaks while the pump runs, but without flow its bacteria starve within hours - so the choice is yours",
        ],
      },
      {
        title: "Water and the socket never meet",
        text: [
          "Water runs down along a cable. If the cable goes from the tank straight into the socket, that is where the water will go.",
        ],
        points: [
          "Make a drip loop: let the cable hang lower than the socket. The drops will fall from its lowest point",
          "Fit an RCD (GFCI): it cuts the power when the current goes the wrong way",
          "Keep the power supplies and boards higher than the pipes and filters",
          "Switch the devices off before you put your hands in the water",
        ],
        links: [{ label: "The rules behind the layout", page: "system#the-rules-behind-the-layout" }],
      },
      {
        title: "The power goes - the valves close by themselves",
        text: [
          "A spring keeps the fresh-water and CO2 valves closed. It takes current to open them. So without it the tank won't flood and the fish won't be poisoned.",
        ],
        points: [
          "The power is back - the services go on from their saved state. An interrupted dose of water is closed and counted, never topped up blindly",
          "A small UPS for the controller and the nodes keeps the history and the alarms",
          "The pump and the heater need a bigger one. Work out how many hours the tank has to hold out",
        ],
      },
      {
        title: "Who hears about it and how",
        text: [
          "The LEDs on the nodes show the worst state. The buzzer sounds for the message groups you chose.",
        ],
        points: [
          "For every value and rule you choose a level: silent, a continuous sound or a few beeps every so often",
          "In quiet hours warnings are silent, and errors sound from the level you set",
          "With notifications set up, the message reaches your phone too",
          "A node that has lost the controller lights its alarm LED by itself",
        ],
      },
      {
        title: "On the screen",
        text: [
          "Service -> System: the table of rules with the thresholds. Service -> Settings -> Messages: how loudly to report every value and every rule.",
        ],
        shot: { name: "aq-service-system", caption: "Service - System - Safety: what happened, the threshold and the action for every service" },
        shots: [{ name: "aq-settings-messages", caption: "Service - Settings - Messages: the warning and error level of every value and rule" }],
      },
    ],
  },
  "uv": {
    slug: "uv",
    title: "UV sterilizer",
    short: "Clears green water and bacteria. Runs on a schedule, and the lamp's hours are counted.",
    lead: "Ultraviolet destroys the algae and bacteria that float in the water. The system switches the lamp on by the schedule, doesn't let it shine into still water and reminds you when it is time to replace it.",
    sections: [
      {
        title: "The lamp clears the water that flows past it",
        text: [
          "The water runs along the lamp, and the ultraviolet damages the cells of algae and bacteria. The biofilter takes what is left of them.",
        ],
        points: [
          "It helps against green water and a bacterial bloom",
          "It doesn't touch the algae on the glass and leaves: they never pass the lamp",
          "Water that runs too fast doesn't get its dose. The maker states the highest flow for your model",
        ],
      },
      {
        title: "In a planted tank it is mostly off",
        text: [
          "Plants need iron, and ultraviolet breaks down the substances that keep it in the water (EDTA and, to a lesser degree, DTPA). The iron settles out, and the plants can no longer take it.",
          "A lamp that shines all day destroys the fertilizer. So switch it on for a purpose: the water has turned green, a bacterial bloom has come. Or briefly, as a precaution.",
        ],
        links: [{ label: "Fertilizers", page: "fertilizers" }],
      },
      {
        title: "The lamp's hours are counted",
        text: [
          "An old lamp still glows but works less. You can't see that by eye, so the system counts the hours.",
        ],
        points: [
          "You enter its life from the lamp's box. The system starts with 9000 hours",
          "Less than 5 % left - a reminder comes. The maintenance list shows how many days it will last",
          "A new system doesn't know your lamp yet and asks you to replace it and enter its life",
        ],
        links: [{ label: "Maintenance", page: "maintenance" }],
      },
      {
        title: "Where it stands and when it works",
        text: [
          "The sterilizer 10 stands on the loop before the biofilter 11, on a relay of the base node. Its time is one row in Service -> Settings -> Schedules.",
        ],
        points: [
          "At first it is two hours a day, from 12:00 to 14:00",
          "The water stands still or there is too little of it - the lamp doesn't come on",
          "To treat fish, a specialist switches it on by hand: the system has no separate mode for it",
          "The lamp's power is part of the consumption statistics",
        ],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: UV sterilizing among the other services" },
      },
    ],
  },
};
