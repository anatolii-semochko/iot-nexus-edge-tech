---
title: "Energy"
description: "The demo's energy system: 336 kWp of PV, nine turbines, 268 kWh of batteries and the grid by the day-ahead prices, with the Ledger counting it in money."
order: 2
---

![The energy field](screen:dashboard-energy)

**What it is for.** A site with its own generation pays least when it uses
its sun and wind itself, charges the batteries when power is cheap and sells
when it is dear - every quarter of an hour, by prices that change every hour.
Done by hand it isn't done; done by a timer it is wrong half the days.

## How it is built

Four processes, each a package of the platform (Library -> Processes), linked
in their settings:

- **Grid Connection** (`energy-grid`) - the grid meter (power, the three
  phases' voltage, frequency, the import and export counters); the **prices**:
  the day-ahead market of the DE-LU bidding zone, read every hour, plus a
  surcharge for buying (17.5 ct/kWh) and a deduction for selling; the
  connection's limits (import 250 kW, export 450 kW).
- **Energy Field** (`energy-field`) - the units in **groups**: Field 1 (14 PV
  blocks, 168 kWp, three 95 kW turbines), Field 2 (8 blocks, 96 kWp, one
  turbine), the Workshop roof (6 blocks, 72 kWp) and the Small wind (five
  3.7 kW turbines); 28 PV blocks, 336 kWp together; four battery cabinets of
  67 kWh. Each unit has its own **yield factor** (a block's soiling
  or shade, a turbine's site), so no two make the same. It decides every tick:
  what the batteries do, what goes to the grid, what is curtailed - by its
  **strategy** (the reserve kept for an outage 20 %, the SoC window 10-95 %,
  export and charging from the grid allowed) and the plan.
- **Energy Ledger** (`energy-ledger`) - the money: what the energy would have
  cost without the system and what it really cost, by day, by account (the
  buildings, the twelve tenants); the **day plan** (the next day's quarter
  hours by the prices and the weather forecast), the calendar (the holidays
  of Hesse - a holiday is a weekend-like day), the peak limit (170 kW).
- **Weather Node** - the radiation, the wind and the temperature the field and
  the plan run on.

The heating systems take part: their heat pumps are the largest loads, and
their planner shifts heat into the cheap hours (Heating).

## What it shows

- **Energy -> Energy** - the field: every group and unit live, the batteries'
  SoC, the grid's flow, the decision in words.
- **Energy -> Energy Ledger** - the days in money, the plan, the similar days
  the plan was chosen by, the anomalies, the tenants' bills.
- **Energy -> Overview** - the whole energy on one screen.

## What to change

The strategy - on the field's panel (Auto / Manual / Island, the reserve,
export); the groups, the batteries' charge bands and the critical states - in
the field's **settings** (Processes -> Energy Field -> the settings button); a
new block or turbine and a unit's yield factor - in the field's config, e.g.
by the AI's Config proposal; the grid's bidding zone, surcharges and limits and
the Ledger's accounts, calendar and peak limit - in their processes' settings. The AI
Assistant reads all of it - ask it why the batteries held this morning.

More on the module - [Energy](/docs/modules/energy/).

**[Open the demo as the energy operator](demo:?account=energy#/dashboard?at=Energy)**
