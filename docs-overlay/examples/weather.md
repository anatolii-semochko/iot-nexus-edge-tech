---
title: "Weather"
description: "The demo's weather station - its sensors, the forecast for its town, and the systems that read it."
order: 4
---

![The weather station](screen:weather)

**What it is for.** The sun, the wind and the cold decide what the energy
field gives and what the heating needs. One station, read by every system,
instead of a sensor per system.

## How it is built

The **Weather Node** process (`weather-control`) on its node with eight
devices - temperature, humidity, pressure, wind speed, rain, light level,
solar radiation, a heartbeat. The **forecast** - three days for
Schilda, a town from an old book with the real weather of central Germany
(51.31 N, 9.48 E), refreshed every hour; the light's **zones** (dark, dusk,
overcast, medium, sunny, very sunny - each with its threshold and colour). In
the demo the sensors are simulated and **follow the forecast**, every five
minutes, so the site's day looks like the real day over central Germany.

Who reads it: the **Energy Field** (radiation and wind - the generation), the
**Energy Ledger** (the forecast - the day plan), each **Heating control** (the
outdoor air - heating or cooling) and the planner, the AI (its weather tool).

## What it shows

The **Weather** avatar on the Dashboard's top level and **Premises -> Energy
Field -> Weather**: now, the next hours, the three days, the anemometer
turning with the wind.

![The next 24 hours and the days ahead](screen:weather-forecast)

## What to change

Its process **settings** (Processes -> Weather Node -> the settings button): the place and the coordinates, the days, the refresh, the light
zones; on a real site - its devices instead of the simulation.

More on the module - [Weather](/docs/modules/weather/).

**[Open the demo - the weather](demo:?account=owner#/dashboard?at=Weather)**

![The settings: the place, the forecast, the light's zones](screen:config-weather)
