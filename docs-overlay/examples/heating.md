---
title: "Heating"
description: "The demo's heating: heat pumps and buffer tanks in four buildings, every room with its own setpoint, one planner shifting the heat into the cheap hours."
order: 3
---

![The heating overview](screen:heating-overview)

**What it is for.** Heat pumps are a site's largest loads. Left "as the
installer set them" they heat in the dearest hours and all start at once;
run with the prices, the weather and the tanks they cost a part of that, and
the rooms don't notice.

## How it is built

One **Heating control** process (`heating-control`) per building, each with
the same blocks - its groups:

| Building | Heat pumps | Buffer tanks | Rooms / heaters |
|---|---|---|---|
| Owner's house | 1 | 1 (utility room) | 7 - ground and upper floor |
| Office building | 6 | 2 (technical room) | 16 - floor 1 and the twelve units |
| Workshop | 5 | 3 (technical room) | 6 radiant heaters in the hall |
| Hangar | 3 | 2 (technical room) | 4 wall heaters in the hall |

- **The plant** - the heat pumps, started one by one, the least run first;
- **the storage** - the tanks with their lowest and highest temperature and
  volume: the heat a building can wait on;
- **the consumers** - each room's fan coil or heater with its rated power, its
  setpoint and schedule; a unit's own meter for the tenant's bill.

Each links to the **Grid Connection** (the prices), the **Weather Node** (the
outdoor air - heating, cooling or automatic by it), the **Energy Ledger** (its
signal: dear - the tanks carry the rooms; cheap or a sun surplus - store more)
and the **Heating Planner** (`heating-planner`) - one for all four buildings:
the next hours' plan slot by slot by its strategy (least cost, gentle,
comfort, the sun - or the cheapest of them each time).

## A building, from the grid to the room

![The office building's heating: the grid's power for the heat pumps, the outdoor air, the six heat pumps with their heat, electricity and COP](screen:ex-heating-office)

The office building's scene reads top to bottom the way the heat goes. The
**supply row**: the electricity the heat pumps and the fans take from the grid,
with the last day and the plan ahead, and the outdoor air the heat comes from.
The **heat pumps**: six air-to-water units of 12 kW, their heat, electricity
and COP together and each one's own gauges - the flow temperature and the
power; the mode (auto, heating, cooling, off) and what the plant does now:
"heating - auto, by the plan, charging the tanks". The line under them counts
the day: the heat delivered to the rooms, its cost and what it saved against
heating without the system.

Below come the two 800 l **buffer tanks** - their charge in kWh and per cent,
the layers' temperatures - and the **rooms**: sixteen fan coils of 9 kW, each
with its room's temperature and humidity, its fan and valve. A block opens its
popup: its figures, its day's chart, its model and its place on the map.

## A room

![A room's heating card: the fan coil on, the room's temperature and humidity, the setpoint with its buttons, the power and the heat meter of the day](screen:ex-heating-room)

Each room is also a card of its own, in the building's tree: **Premises ->
Office building -> Floor 1 -> Reception -> Heating**. It shows the fan coil
(on or off), the room's temperature and humidity, its **setpoint** with the
- / + buttons, the power it takes now, the **heat meter of the day** - the
tenant's share of the heat - and the mode. A person with the right to control
it changes the setpoint here; the rest only sees it.

![The Reception room: its heating, the Cichlid Tank and the light, side by side](screen:ex-heating-reception)

The room's own page gathers what is in it - here the heating, the Cichlid Tank
and the light. The same card is used for every room of every building, so a
tenant's role can open its own units and nothing else.

A room that is colder than its setpoint is brought back first: the planner
takes the rooms' measured temperatures, uses the comfort margin for a small
deficit and plans the rest as extra heat over the next two hours, then goes
back to holding the setpoint at the cheapest cost.

## The plan

![The heating plan: the AI's summary of today's strategy, the plan's electricity against the band control, the four strategies compared over the same hours](screen:ex-heating-plan)

**Heating -> Plan** shows the planner's work for all four buildings or one:
the electricity of the plan for the next two days against the plain band
control, the saving, the heat now and the rooms' margin used. The four
strategies are computed over the same hours side by side - their cost, their
saving, the heat pumps' starts, how long the rooms stay under their setpoint,
the sun's kWh stored - and the chart under them shows the prices, the plan's
heat and the tanks' charge slot by slot. At the top the AI Assistant explains
the day's choice in a few sentences: the weather, the prices, why this
strategy.

## What to change

![A heating system's settings](screen:config-heating)

A room's setpoint and schedule, a heat pump's priority, the tanks' band, the
mode - in the building's process **settings** (Processes -> its heating ->
the settings button); the strategy - in the planner's, or with the
Fixed / Cheapest / Balanced choice on the plan. A day note "room closed" sets
a room back for the day. The AI can make the day's heating plan on a schedule
(AI -> the calendar).

More on the module - [Heating](/docs/modules/heating/).

**[Open the demo as the heating operator](demo:?account=heating#/dashboard?at=Heating)**
