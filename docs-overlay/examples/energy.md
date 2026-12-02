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

![The whole energy on one screen: the grid, the generation, the batteries, the consumption and the day's money](screen:energy-overview)

**Energy -> Overview** puts the whole energy on one screen: the generation (the
sun and the wind now), the grid with this quarter hour's buy and sell price,
the batteries' charge and what they do, the site's consumption. In the middle -
the mode (Auto, Manual, Island), the plan in words ("holding the batteries")
and the next 24 hours' prices as bars coloured by what the plan does in them
(cheap - charge, dear - sell); under it the day so far: bought, sold, the
balance in money, generated and consumed, the reserve kept for an outage.

![The energy field's generation: every PV block and turbine of the four groups, live](screen:hero-energy)

**Energy -> Energy** is the field itself: the four groups with every PV block
and turbine, each with its own output (the soiling, the shade and the site make
two blocks of the same size differ), the battery cabinets with their charge,
the grid's flow and the consumers. A unit, a group or the grid opens its popup.

![The grid connection's popup: the power, the phases, the frequency, the prices and the day's chart with the connection's limits](screen:common-unit-popup)

The **grid connection's** popup shows what the meter sees - the power, the
three phases, the frequency - with the buy and sell price of this quarter hour
and the day's chart against the connection's limits (import, export, the peak
limit the Ledger keeps under).

## The money

![The Energy Ledger: the day's account, the plan ahead, the strategy and what it saves](screen:energy-ledger)

**Energy -> Energy Ledger** counts all of it in money, the way the bill
does. Its **Journal** takes a day, a month or a year from what the energy would
have cost without the system, step by step - the heat pumps' shifting, the
storage, the own generation, the sales - to what was really paid. Its
**Tenants** tab gives the twelve office tenants and the buildings their own
accounts from their own meters, so a tenant's bill is a report, not a
spreadsheet. Over it the AI Assistant writes the day's operation in a few
sentences: the strategy, why, the weather and the prices.

The **day plan** is made ahead in quarter hours by the day-ahead prices and
the weather forecast, with one of the strategies - least cost,
self-sufficiency, reserve, peak shaving, sales - fixed or taken each morning
from the most similar recorded days (the weather, the prices, the day's type,
the season). When new prices make another strategy cheaper, the Ledger proposes
it - applied at once or waiting for a person's Accept. The **Plan** tab shows
the quarter hours ahead.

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
