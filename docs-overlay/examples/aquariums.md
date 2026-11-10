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
each with its own process (the aquarium package - a private one, built on the
same core):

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
