import type { IntegrationsContent } from "./types";

export const en: IntegrationsContent = {
  title: "Integrations and AI",
  description:
    "How Nexus Edge connects a site to the world around it: weather and energy prices, the business's own systems, a Dashboard for every role, an AI assistant from installation to servicing, and MCP for any AI agent.",
  eyebrow: "Integrations and AI",
  slogan: "The site, the world around it and the AI. One control system.",
  lead: "A site doesn't run in a vacuum: the weather, the prices, the accounts, the people and their roles all decide what the equipment should do. Nexus Edge brings them into the same system the devices are in. Every claim below is marked: implemented, possible or planned.",
  status: { live: "Implemented", possible: "Possible", planned: "Planned" },
  services: {
    eyebrow: "Outside services",
    title: "The world around the site, read once for every system",
    lead: "An outside source comes in through the same gateway as a device: read once, stored in the history, served to every process, screen and the AI.",
    items: [
      { status: "live", text: "Weather forecast (Open-Meteo) - for the heating, the energy plan, the light and the AI." },
      { status: "live", text: "Energy prices: the day-ahead market (Energy-Charts, aWATTar as a fallback), time-of-use tariff zones, a fixed or market sale price." },
      { status: "live", text: "The outdoor weather station - light zones, temperature, wind - shared by the aquariums, the energy field and the heating." },
      { status: "possible", text: "Exchange rates, prices and tariffs of goods and services, external calendars - any HTTP / REST source as a package." },
    ],
    alt: "A Nexus Edge cabinet in the middle, around it the weather, the prices, a screen, a phone and the accounts, the AI mark over it - and a bigger system behind that controls it from outside",
  },
  systems: {
    eyebrow: "Your other systems",
    title: "Talks to the business, not only to the equipment",
    lead: "Energy and money, alarms and reports - the data a site produces is useful far beyond its control room.",
    items: [
      { status: "live", text: "The energy and money journal: one record a day, savings for a day, a month, a year, and the costs by account - private, business, what to re-bill to tenants." },
      { status: "live", text: "Alarms and messages by level and by group - who receives what, with sound and the LEDs on an operator's node." },
      { status: "live", text: "The REST API behind the interface - every action under the same rights as a person." },
      { status: "possible", text: "Export to accounting and reporting systems - files or a scheduled push." },
      { status: "planned", text: "A public, documented API and webhooks to drive the site from outside; e-mail and messenger alerts." },
    ],
  },
  external: {
    eyebrow: "Controlled from outside",
    title: "A whole site as one smart node",
    lead: "Nexus Edge doesn't have to be the top of the system. A site with its own control, safety and history can itself be a node of a bigger one - a group of sites, a company's SCADA or ERP, an AI agent - taking commands from above and still keeping its own rules.",
    items: [
      { status: "live", text: "MCP: an outside AI agent reads the site and proposes or applies changes - configuration, commands, installation - at the access level the site gave it." },
      { status: "live", text: "The REST API: the same actions as the interface, under a user's rights." },
      { status: "live", text: "The safety rules stay local: an outside command that would break one is rejected on site, whoever sent it." },
      { status: "live", text: "Values pushed upward to a SCADA, an MES or a Unified Namespace - as a Modbus TCP server, a Sparkplug B edge node and an OPC UA server; a write from outside is a person's command." },
      { status: "planned", text: "A public, versioned API for building over many sites." },
    ],
  },
  people: {
    eyebrow: "People",
    title: "One system, a different view for every role",
    lead: "The owner, the operator, the technician and the guest look at the same data - each sees and changes only what their role allows.",
    items: [
      { status: "live", text: "A Dashboard per role - panels, cards, the screens of every package." },
      { status: "live", text: "Rights on every object: a guest, a viewer, an operator, an administrator - and the groups." },
      { status: "live", text: "Four interface languages; the history remembers who did what." },
      { status: "live", text: "The notification centre: new messages, active warnings and errors - and the object they are about." },
    ],
    more: "Roles in the guide",
  },
  ai: {
    eyebrow: "The AI assistant",
    title: "From installation to everyday servicing",
    lead: "The assistant reads the same system the operator sees and works through the same tools - so every step can be checked, accepted or refused.",
    stages: [
      { tag: "01 / Install", title: "Puts the site together", text: "Proposes the nodes, the devices and the processes to install, from the library - the person accepts." },
      { tag: "02 / Configure", title: "Tunes it", text: "Reads a package's settings and its documentation, proposes changes with the reason - the light plan, the heating plan, the limits." },
      { tag: "03 / Control", title: "Runs it", text: "Proposes commands - a mode, a set point, a water test - within the safety rules nothing can bypass." },
      { tag: "04 / Service", title: "Looks after it", text: "Notes of the day, anomalies in energy and money, the logs around an event, similar days - and scheduled work from its own calendar with a report." },
    ],
    limits: [
      { status: "live", text: "Access levels per assistant instance - Off, Confirm or Auto - for reading, configuring, controlling and installing." },
      { status: "live", text: "Models: OpenAI, Anthropic or a local OpenAI-compatible server (Ollama, LM Studio, vLLM) - then the data stays on site." },
      { status: "live", text: "Token limits per connection and per person a day; the key is stored encrypted and never shown." },
      { status: "live", text: "Image analysis: a camera sends a picture, the AI describes it and finds the target objects - the result goes back to a device." },
    ],
    more: "The AI assistant in the guide",
    alt: "The AI mark above a Nexus Edge cabinet, faint rays from every device to it",
  },
  mcp: {
    eyebrow: "MCP",
    title: "Any AI agent, the same limits",
    text: "The assistant's tools are open to any MCP client - Claude Code and other agents - over Streamable HTTP. An external agent works as one of the site's assistant instances: the same access levels, the same proposals, the same history.",
    points: [
      "A bearer token made in the interface, shown once, stored as a hash.",
      "Proposals wait for a person's Accept - or are applied at once where the level is Auto.",
      "The same tools the built-in assistant uses: the overview, the history, the plans, the documentation.",
    ],
    more: "Connections and MCP",
  },
  cta: { title: "See it running", lead: "The demo is the system itself, with simulated devices - the AI assistant included.", demo: "Open the live demo", capabilities: "Capabilities" },
};
