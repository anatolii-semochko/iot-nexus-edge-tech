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
| Office building | 4 | 2 (technical room) | 16 - floor 1 and the twelve units |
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

## What it shows

- **Heating -> House / Office building / Workshop / Hangar** - the scene: the
  outdoor air, the heat pumps, the tanks, the rooms and the heat flows; a block
  opens its details and charts.
- **Heating -> Plan** - the planner's plan and what it saves against the plain
  band control.
- **Premises -> a building -> Heating** - the same system from the building's
  side, next to its rooms.

## What to change

A room's setpoint and schedule, a heat pump's priority, the tanks' band, the
mode - in the building's process **settings** (Processes -> its heating ->
the settings button); the strategy - in the planner's. A day
note "room closed" sets a room back for the day. The AI can make the day's
heating plan on a schedule (AI -> the calendar).

More on the module - [Heating](/docs/modules/heating/).

**[Open the demo as the heating operator](demo:?account=heating#/dashboard?at=Heating)**
