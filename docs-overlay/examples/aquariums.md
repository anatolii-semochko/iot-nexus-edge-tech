---
title: "Aquariums"
description: "The demo's three aquariums - a planted aquascape with every module, a calm tank and a cichlid tank: light, CO2, dosing, water, equipment, maintenance."
order: 5
---

![An aquarium](screen:aquarium)

**What it is for.** A living system doesn't forgive a failure - a few hours
with a stuck heater or no oxygen and the loss is beyond repair - and caring for
it by hand takes hours a week. Here the tank runs itself for months and tells
the person what it needs, ahead.

## How it is built

An aquarium is a **node tree**: the tank's controller and the modules on it,
each with its own process ([the aquarium package](https://github.com/anatolii-semochko/iot-nexus-edge-aquarium), built on the same
core):

| Tank | Its processes |
|---|---|
| Planted Aquascape | Control, Light, CO2, Dosing, Water Quality, Simulation, the light's Simulation |
| Calm Tank | Control, Simulation |
| Cichlid Tank | Control, Light, Simulation, the light's Simulation |

- **Control** - the tank: its biology (the fish and the plants it holds), the
  equipment (the heater, the filter, the circulation, the UV), safe failure -
  an output that could harm closes by itself;
- **Light** - the luminaire's channels by the day, the week, the month and the
  year, held to a target of Wh per day (the plants get the same light whatever
  the season's shape);
- **CO2** - by the pH and the KH, the cylinder's level;
- **Dosing** - the fertilizers by the plan, the bottles' levels months ahead;
- **Water Quality** - the probes (temperature, pH, conductivity...), their
  calibration, the manual tests.

## A day of the planted tank

**The light.** The luminaire follows a day profile - its channels' curves over
the day, held to a target in Wh per day, so the plants get the same light in a
short winter profile and a long summer one. The profiles sit in the tank's
**Service -> Main Light**: the default, a demo day, a siesta (the light
lowered at noon against algae), a summer and a winter day, each with its
maximum power and its total Wh; the week, the month and the year say which
profile runs when.

![The Main Light's day profiles: each with its preview, its maximum power and its Wh per day](screen:aq-light-day)

A profile is built from two editors. The **spectrum template** sets the mix of
the luminaire's seven channels - two plant channels, cold and warm white, red,
green and blue - each with its own power in watts, so "a sunny day" or "a
sunset" is a colour, not only a brightness. The **power curve** draws how the
whole power runs over the 24 hours - its step, raw or smoothed, the ramps of
the sunrise and the sunset - and plays it on the luminaire as a test before it
is saved; the total in Wh is counted as the curve is drawn.

![The spectrum template editor: the seven channels of the "Sunny Day" template, each with its power](screen:aq-light-spectrum-edit)

![The power curve editor: the "Summer Day" curve over 24 hours, its step and smoothing, the test and the total Wh](screen:aq-light-curves-edit)

**The water and the fertilizers.** The fresh water is changed every day in
small doses - here 10 % of the tank's volume split into four doses - and only
when the supply has its pressure; a dose that takes longer than expected is
stopped. The five fertilizers - N, P, K, Fe and micro - are dosed in
millilitres a day, one channel after another with a pause between them, and
each bottle's level says how many days it lasts.

![The Dosing tab: the daily water exchange, its doses and pressure; the five fertilizers in ml a day and how long a bottle lasts](screen:aq-service-dosing)

**What happened.** The tank's **History** lays every probe and every device on
one time line: the temperature, O2, pH, the flow, the filters' cartridges and
the CO2 cylinder above, and under them when the heater, the compressor, the CO2,
the UV and each dosing pump worked - so a dip in pH is seen next to the CO2
that caused it.

![The History: the probes as curves, the devices' work as bars on the same time line](screen:aq-history-parameters)

**What is due.** The maintenance list on the tank's card counts down to each
job - the water change, every filter cartridge by the litres it still has, the
CO2 cylinder by its pressure, the fertilizer bottles - green while there is
time, yellow when it is due.

![The maintenance list: the water change today, the filter cartridges in litres and days left, the CO2 cylinder](screen:aq-maintenance-list)

## What it shows

**Aquariums -> a tank**: the tank's scene live (the water, the fish, the
light, the equipment), a module's block opens its panel, its history and
charts; the maintenance list - what is due, when, what to buy.

## What to change

The light's programs and target, CO2's pH band, the dosing plan, the
equipment's limits - in the tank's **Service** popup (Dashboard -> the tank ->
Service: Control, Devices, Main Light, Dosing, Calibration, Profile,
Settings); a water test or a calibration - there too. The aquarium keeper's role runs the tanks
and nothing else.

More on the module - [Aquarium](/docs/modules/aquarium/).

**[Open the demo - the aquariums](demo:?account=owner#/dashboard?at=Aquariums)**
