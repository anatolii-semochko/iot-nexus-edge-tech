---
title: "Roles - try each in the demo"
description: "The guest, the owner, the operators, the engineer, the service technician, the dispatcher, the lease manager and the tenant, the administrator: what each sees and does, with a link into the demo in that role."
order: 3
---

A person works in Rasbora through a role. A role is a table: which objects
(an energy field, a heating system, a tank) it may view, control or
configure, which sections and which pages it gets
([Roles](/docs/platform/configuration/users/roles/)). The roles below are a
usual set - an installation makes its own.

Each link opens the public demo in that role, without signing in. The demo is
shared, so every role there is **read only**: you see the role's pages,
panels and buttons, and nothing changes.

## Guest - a public page of the system

The system can be open to everyone, with no account: a visitor gets a page of
their own - e.g. a public aquarium, a weather station, a showroom's energy.
The administrator switches the guest on and chooses its role
([Guest](/docs/platform/configuration/users/guest/)) - what it sees, which
pages, how many AI tokens a day for all the visitors. Each browser has its own
guest session; the visitor's choices (the language, the theme) stay in their
browser; the guest changes nothing. A site may link into a chosen guest role.

The demo's visitor sees the energy, the heating, the metal shop, the aquariums
and the weather - the Dashboard only, with no menu.

**[Open the demo as a guest](demo:?account=visitor)**

## Owner - the information panels

The owner of a house, a site or a business looks, does not operate: the
Dashboard with every panel, the AI Assistant to ask about the state, the
library, the docs, the messages. No engineering pages, no simulation marks,
no settings to change.

**[Open the demo as the owner](demo:?account=owner)**

![The owner: every panel, a short menu](screen:ex-role-owner)

## Operator - the control panels

An operator runs their own area - the same Dashboard panels, with the
controls: modes, set points, strategies, the light, starting and stopping the
units; the AI Assistant that may act within the role; the logs and the
messages. The rest of the site is visible only where the work needs it (e.g.
the weather and the Energy Ledger for the energy operator). The demo has the
energy operator, the heating operator and the aquarium keeper.

**[Open the demo as the energy operator](demo:?account=energy)** -
**[as the heating operator](demo:?account=heating)**

## Engineer - the access to everything technical

The engineer configures the system: the nodes and the devices, the
processes and their settings, the simulator, the live events and the logs,
the library, the service (the Dashboard's cards, the commands, the
database). Every object at every level - view, control, configure.

**[Open the demo as the engineer](demo:?account=engineer)**

![The engineer: the whole menu and the Simulation badge](screen:ex-role-engineer)

## Service technician - the maintenance

The service technician keeps the equipment working: the tests, the
calibrations, the cleaning and the replacements, on every installation -
view, control, configure. The units show as if real: no simulator, no
simulation marks, no system service (backups, the database).

**[Open the demo as the service technician](demo:?account=service)**

![The service technician: the devices, the processes and the logs, with no simulation marks](screen:ex-role-service)

## Dispatcher - the whole site at a glance

A dispatcher watches everything and runs nothing: every panel, the nodes,
the devices, the processes, the live events and the logs - to see a problem
first and call the one who fixes it.

**[Open the demo as the dispatcher](demo:?account=dispatcher)**

![The dispatcher: sees everything, changes nothing](screen:ex-role-dispatcher)

## Lease manager and tenant - the rented units

The lease manager sees the office building's units, their meters and the
Energy Ledger's bills by tenant. A tenant sees only their own unit (Unit 2.01)
and its meter - their consumption and what it cost, nothing of the others.

**[Open the demo as the lease manager](demo:?account=lease)** -
**[as the tenant](demo:?account=tenant)**

![The tenant: fewer cards, a menu of two lines](screen:ex-role-tenant)

## The AI Assistant in the demo

Every role above except the visitor can talk to the AI Assistant about what
the role sees - read only: it explains, checks and plans, it changes nothing.
The demo's visitors share one budget of AI tokens a day; when it is used up,
the assistant asks to come back tomorrow. A question off the site's topic is
not answered and not kept.

## Administrator - the whole system

The administrator (built in) does everything the engineer does, and manages
the people: the users, their roles and AI tokens, the guest, the roles'
tables, the AI connections, the backups.

**[Open the demo as the administrator](demo:?account=admin)**
