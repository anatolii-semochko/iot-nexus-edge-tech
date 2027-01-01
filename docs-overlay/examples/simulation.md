---
title: "Simulation and service"
description: "How the demo runs with no hardware - the simulated nodes and physics - and the service technician's visits it plays."
order: 7
---

![The Simulator](screen:simulator)

**What it is for.** A system is built and checked before the first sensor is
bought; a site is switched to the real hardware node by node; a demo runs for
anyone with nothing wired. All of it is the same simulation.

## How it is built

- **Simulated nodes and devices.** Every node of the demo is **virtual**: its
  devices are read and written like real ones (the same EdgeX profiles, the
  same commands, the same safety rules), only a simulation answers. The Nodes
  page's **Physical / simulated** switch would move one to real hardware live.
- **Simulation processes** play the slow physics: a tank warming and cooling, a
  battery charging, a heat pump's heat, the PV by the radiation, a turbine by
  the wind, an aquarium's water changing - each a process of its package
  (e.g. Planted Aquascape Simulation), on the same tick as the control.
- **The weather follows the forecast**, so the day is the real day over central Germany.
- **History.** The demo's past (months of the series, the Ledger's days) is
  seeded once from the same models, so the charts and the AI have a history
  from the first visit.
- **The marks.** Who may see the simulation (the engineer, the administrator)
  sees the blue tint on simulated rows and the header's Simulation badge;
  the owner, the operators and the service technician see the units as real.

![The Planted Aquascape's simulation opened: the model's values, the faults to switch on, a person's actions](screen:simulator-tank)

## The service visits

A demo process of its own, **Service visits** (`demo-maintenance`), plays the
service technician: Monday and Thursday from 09:00 it visits every aquarium -
the due water tests, the probes' calibration, the UV lamp, the cartridges, the
CO2 cylinder and the bottles due before the next visit. It **acts as** the
technician (Processes -> its settings -> Acts as): his rights, his name on
every test and command it records - the same as a person doing the work. Some
visits come a day late, some items wait for the next one - as in life.

**[Open the demo as the engineer - the Simulator](demo:?account=engineer#/simulator)**

![What is due on a tank: the technician's list](screen:aq-maintenance-list)
