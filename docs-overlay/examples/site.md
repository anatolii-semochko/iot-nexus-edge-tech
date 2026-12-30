---
title: "The site"
description: "The demo's site as a tree - zones, buildings, storeys, rooms - and how the Dashboard and its navigator show it."
order: 1
---

![The navigator over the Dashboard](screen:demo-navigator)

A real site is a place, not a list of devices: a house, an office, a
workshop, each with storeys and rooms, and the equipment in them. Rasbora
keeps that place as the **Dashboard's tree of cards**, and the same tree is
what a person browses, what a role is cut by, and what the AI reads.

## The tree

The demo's top level - by what the site does:

- **Energy** - the field, the Ledger, the overview;
- **Heating** - the four buildings' heating, the planner's plan, the overview;
- **Aquariums** - three tanks;
- **Premises** - by where things are: the **Residential Building** (ground and upper
  floor, its heating and electricity), the **Office building** (floors 1-3,
  twelve rented units on floors 2-3), the **Workshop**, the **Hangar**, the
  **Energy Field** with the weather;
- **System** - the resource monitor, nodes, processes, logs;
- **Weather** - the station's avatar on the top level.

One device can be in two branches: a room's radiator is under Heating (the
system that runs it) and under Premises (the room it warms). That is the
point - an energy operator looks by system, a facility manager by place, the
owner by both.

How it is built: a **folder** card per level, an **avatar** per live unit
(its small picture opens its component), a **component** at a level's full
width (e.g. the energy overview). Service -> Config -> Dashboard arranges it;
a folder's own picture (the islands, the buildings) is uploaded there.

## The navigator

![The navigator - the zones as strips](screen:demo-navigator-zones)

Under the top level the demo adds a **component** of its own - a navigator
over the same tree, for a site with many places:

- **the buildings' tabs** (Residential Building, Office building, Workshop, Hangar):
  the storeys as 3D blocks side by side; a room or an aquarium on the picture
  opens its card, the storey's name - the storey's; every room's status at its
  middle (green - all well, yellow - a warning, red - an error);
- **Tree** - the whole tree with a search by a part of a word; the folders you
  opened stay open;
- **Zones** - the levels as strips of tiles; a tile opens the next level, the
  chain stays as you left it.

It is a package of the demo, not of the core (`demo/plugins/demo-navigator`) -
the way a customer's project adds its own view: its maps (which picture, which
hot spots - the rooms' outlines), its texts in four languages.

## Who sees what

A role cuts the same tree: the tenant of Unit 2.01 sees their unit and its
meter only, the heating operator - Heating and the rooms it warms, the owner -
everything to look at, nothing to change. A card shows only where the role
sees its object; a folder - only with something inside. The roles with their
links into the demo - [Roles](/docs/getting-started/roles/).

**[Open the demo - the Premises](demo:?account=owner#/dashboard?at=Premises)**
