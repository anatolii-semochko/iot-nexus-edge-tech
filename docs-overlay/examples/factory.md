---
title: "Factory"
description: "The demo's metal shop: aluminium parts from the bar to the pallet - the saw, the CNC, the anodizing line with its hoist, the oven, QC - with the people, the chemistry and the energy in one plan."
order: 6
---

![The metal shop's plan: the warehouse, the saw, the CNC, the anodizing line with its hoist, the oven, packing, the utilities and the chemistry](screen:factory-shop)

**What it is for.** A small shop loses its hours between the machines, not in
them: the parts waiting for a bath, the oven opened for nothing, the
concentrate ordered a day too late, the people walking for a figure. Here the
shop's floor is one plan with every figure on it, the automation waits for the
people where they have to act, and every batch can be traced back to the bath
and the minute.

## How it is built

The shop makes aluminium parts from the bar stock to the pallet: the blanks
are sawn, machined on two CNC machines, anodized on an eight-bath line with an
automatic hoist, dried in the oven, checked and packed. Its processes, each a
package of the platform with its own settings:

| Process | What it runs |
|---|---|
| Machining (`machining`) | the saw, the two CNC machines, the jobs and their programs, the bar stock |
| Anodizing line (`anodizing-line`) | the eight baths by the recipe, the hoist, the rectifier |
| Drying oven (`drying-oven`) | the chamber's temperature, its door, the loads |
| QC and packing (`quality-control`) | the coating check, the passed share, the packs |
| Chemistry and wastewater (`chem-wastewater`) | the concentrates, the baths' dosing, the wastewater treatment |
| Shop utilities (`shop-utilities`) | the compressor, the chiller, the DI water |
| Metal shop (`metal-shop`) | the shop as a whole: its electricity at the grid's price, the batches in work, the OEE |

Three people work in it - the CNC operator, the line's worker with his cart and
the packer. The automation waits for them: the hoist takes a bar only once its
parts are hung, a CNC cycle starts only once the blank is clamped, the oven
opens only to load or unload. Each step is closed with the green button of the
unit's action panel; the red one stops it.

## What it shows

**Factory -> Metal shop** is the floor itself: eight rooms laid out the way
the parts go, each zone's main figures standing on the floor as gauges - the
blanks at the CNC, the baths' and the oven's temperatures, the air, the bar
stock, the chemicals and the wastewater. The pictures move with the shop: the
hoist carries the bars, the saw cuts, the oven's door opens as the worker
comes. A zone opens its window:

![The anodizing line's window: each bath's temperature and the bar in it with its timer, the rectifier, the coating, the day's bars, parts and kWh](screen:factory-line)

- **the anodizing line** - the eight baths (degrease, rinse, etch, rinse,
  anodize, rinse, dye, seal) with their temperatures and the bar in each with
  its step's timer; the rectifier's current, voltage and density, the coating
  counted from the ampere-hours;

![The CNC machining's window: each machine's state, program, job and cycle, the tool's life, the OEE](screen:factory-cnc)

- **the CNC machining** - each machine's state (running, setup, waiting, tool
  change), its program and job, the cycle and the tool's life left, the day's
  OEE; the saw cuts for the machine with the fewest blanks;

![The chemistry and wastewater's window: the concentrates' levels and days left, the dosing, the wastewater treatment](screen:factory-chem)

- **the chemistry and wastewater** - each concentrate's level, its litres a day
  and the days it lasts; the baths' dosing back into their band; the rinses'
  overflow, the neutralization's pH, the filter press, the discharge.

The summary row over the plan opens the shop's **analysis**: the orders and
their risk to the deadline, the OEE broken down for each machine, the line
and the oven, each unit's and each person's day (working, walking, waiting),
the maintenance due, the consumption in kWh and euros, the event log and the
**traceability** - one batch's whole way from the material to the pallet.

The shop is one of the site's loads: its meter goes into the energy's
balance, the panel shows the day's 15-minute peak as the grid bills it, and
the line heats its baths to the top of their band in the cheap hours and rides
the band's bottom in the dear ones.

On a phone turned sideways the plan fits the screen - see
[The demo on a phone](../phone/).

## What to change

The jobs, the materials and the shift - in **Machining**'s settings; the
recipe (the bath and the minutes of each step) and the line's speeds - in
the **Anodizing line**'s; the concentrates, the dosing bands and the
wastewater's pH - in **Chemistry and wastewater**'s (Processes -> the process
-> its settings button). The AI Assistant knows the whole shop - ask it for the
shift's report, a batch's way or why a warning is on. The demo runs the shop
round the clock and sped up (CNC cycles of 15 to 40 s, baths of 35 s, rinses
of 15 s) so that a visitor sees the motion; the processes' own defaults are a
real shop's times.

Why a shop is automated this way and what it is worth - the
[Factory](/solutions/factory/) section; the module in the guide -
[Factory](/docs/modules/factory/).

**[Open the demo - the metal shop](demo:?account=owner#/dashboard?at=Factory)**
