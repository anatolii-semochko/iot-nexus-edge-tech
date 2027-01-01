---
title: "System examples"
description: "How the processes and systems are built on Rasbora - the demo's as worked examples, each with a link into it."
order: 9
---

The platform is a constructor: nodes and devices, the processes that run
them, the Dashboard that shows them, the roles that open them to people and the
AI that reads them. This section shows how those parts make a working system.
Each example is a system the public demo really runs - what it is for, how it
is built, what it shows, what to change - so it reads as a template for a
customer's own site.

The demo is one site on simulated hardware (the same core and packages a real
site runs; only the physics is played): an owner's house, an office building
for rent, a workshop and a hangar, an energy field with the grid, heating in
every building, a weather station and three aquariums.

![The demo's Dashboard: the energy, the heating, the aquariums, the buildings, the factory and the weather](screen:dashboard)

- **[The site](site/)** - the zones, the buildings and the storeys, how the
  Dashboard's tree and its navigator are built.
- **[Energy](energy/)** - PV, wind, batteries and the grid by the day-ahead
  prices; the Ledger in money.
- **[Heating](heating/)** - heat pumps and buffer tanks in four buildings, one
  planner for all.
- **[Weather](weather/)** - the station every other system reads.
- **[Aquariums](aquariums/)** - three tanks: light, CO2, dosing, water,
  maintenance.
- **[Factory](factory/)** - a metal shop from the bar to the pallet: the CNC, the
  anodizing line, the oven, the chemistry, the people.
- **[Simulation and service](simulation/)** - how the demo runs without
  hardware, and the service visits.
- **[The demo on a phone](phone/)** - the same panel on a narrow screen: what
  changes, the factory across a phone turned sideways, the home screen.

New examples join as the demo grows.

**[Open the demo](demo:?account=owner)**

![The energy field from the first example](screen:energy-overview)

![The metal shop from the factory's example](screen:factory-shop)
