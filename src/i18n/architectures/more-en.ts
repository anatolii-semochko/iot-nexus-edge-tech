// The Architectures section's second stage (2026-12-19): the gateway and the network of sites.
import type { ArchMore } from "./types";
import { SOURCES } from "./sources";

const status = { live: "Implemented", possible: "Possible", planned: "Planned" } as const;

export const moreEn: ArchMore = {
  gateway: {
    title: "A gateway between protocols",
    description:
      "Nexus Edge as a gateway: what comes in over Modbus, CAN, CANopen or MQTT goes out over OPC UA, Sparkplug B, Modbus TCP or CANopen - through one device model, with the names, units and rights of the site; a Unified Namespace fed by the edge; how fast and how far it goes.",
    eyebrow: "Architectures / Gateway",
    h1: "In over one protocol, out over another",
    lead: "A plant has meters on RS-485, a machine on CANopen, sensors on Wi-Fi - and a SCADA that speaks OPC UA, a data platform that reads MQTT. A gateway is what stands between them. Nexus Edge does it not by translating frames, but by passing every value through its own model of the site: a value gets its name, its unit and its owner once, and every interface shows the same.",
    pictureAlt: "Devices of different buses at the left - an energy meter on a post, a compressor, a small wireless node - linked by thin red lines to the Nexus Edge cabinet's logo; at the right an amber arc with messages goes up to an MQTT broker under a gold ring, and a green arc to a SCADA screen",
    back: "Architectures",
    status,
    contents: "On this page",
    sections: [
      {
        id: "bridge",
        eyebrow: "One model in the middle",
        title: "Not a frame translator - a model",
        paragraphs: [
          "A simple protocol converter copies register 40001 to a topic or a node, and every consumer has to know what that number means. Nexus Edge reads a device over its own bus into the device model - a temperature in degrees, a power in kilowatts, a relay with its limits - and the interfaces export that model. A meter replaced by another maker's keeps its device; the SCADA notices nothing.",
          "Every way in feeds every way out: a value read over Modbus RTU can be an OPC UA variable, a Sparkplug B metric and a CANopen object at once, from the same reading.",
        ],
        figure: "bridge",
        alt: "Left - the ways in: Modbus RTU / TCP, CAN nodes, CANopen, MQTT nodes; in the middle - Nexus Edge's device model (a value with its unit, time, rights); right - the ways out: OPC UA server, Sparkplug B edge node, Modbus TCP server, CANopen node",
        see: [{ label: "The ways in: buses and protocols", to: "/protocols/" }],
      },
      {
        id: "uns",
        eyebrow: "Unified Namespace",
        title: "The edge feeds one namespace",
        paragraphs: [
          "A Unified Namespace is one place - usually an MQTT broker - where every system publishes its current state under a hierarchy named after the business, and from which every other system subscribes, instead of point-to-point links between each pair. Sparkplug B gives that namespace a shape: groups, edge nodes, devices, metrics with their types, births that tell a newcomer the whole state, and deaths that tell everyone what is gone.",
          "Nexus Edge joins it as a Sparkplug B edge node: the map names the group and the edge node, the metrics and which of them a host may command. A site's values appear in the namespace by exception - only what changed - and a host's rebirth request brings the full state back.",
        ],
        points: [
          "Topic: spBv1.0 / <group> / NDATA | DDATA ... / <edge node> / [<device>] - the group and the edge node from the map.",
          "Births with names, aliases and types; data by exception with aliases only; the node's death as the broker's Will.",
          "Commands from a host (NCMD / DCMD) only where the map and the metric allow them - done as the acting user.",
        ],
        see: [{ label: "MQTT and Sparkplug B", to: "/protocols/mqtt/#sparkplug" }],
      },
      {
        id: "maps",
        eyebrow: "What a map decides",
        title: "Each way out shows only what it is given",
        paragraphs: [
          "A gateway that exposes everything is a hole, not a gateway. Each interface of Nexus Edge has its own map: the devices it shows, their names (an OPC UA browse name, a Sparkplug metric) or addresses (a Modbus register, a CANopen index), the scale where a protocol needs integers, and a write flag per tag that is off until someone turns it on. The maps are edited in the process's settings and checked by the same schema the API uses.",
        ],
        see: [
          { label: "Writes from above", to: "/architectures/supervised/#writes" },
          { label: "Ports and to whom", to: "/architectures/network-security/#ports" },
        ],
      },
      {
        id: "timing",
        eyebrow: "How fast",
        title: "Seconds, not milliseconds",
        paragraphs: [
          "Two clocks set a value's way through: how often its device is read on its own bus, and how often the interfaces refresh the values they export - once a second by default, a setting of the service. That is right for supervision, a data platform, energy and reports; it is not a link for an interlock between two machines. A signal that must stop a machine in milliseconds stays wired, or in a PLC, never through a gateway.",
        ],
        see: [{ label: "Where a loop belongs", to: "/architectures/controller/#levels" }],
      },
    ],
    figures: {
      bridge: {
        inTitle: "In",
        outTitle: "Out",
        modbus: "Modbus RTU / TCP",
        can: "CAN nodes",
        canopen: "CANopen devices",
        mqtt: "MQTT nodes",
        model: "Device model",
        modelSub1: "value + unit + time",
        modelSub2: "name - owner - rights",
        opcua: "OPC UA server",
        sparkplug: "Sparkplug B node",
        modbusOut: "Modbus TCP server",
        canopenOut: "CANopen node (EDS)",
      },
    },
    nexus: {
      eyebrow: "In Nexus Edge",
      title: "What the gateway has",
      lead: "In the demo the grid meter (Modbus), the compressor (CANopen) and the oven's PLC go out over all four interfaces at once.",
      items: [
        { status: "live", text: "Four ways in (Modbus RTU / TCP, CAN, CANopen, MQTT) and four ways out (OPC UA, Sparkplug B, Modbus TCP, CANopen) over one device model." },
        { status: "live", text: "One reading feeds every interface - the same value, the same moment." },
        { status: "live", text: "Interface maps: names, addresses, scale, writes per tag, off by default; edited in the settings, checked by the schema." },
        { status: "live", text: "Sparkplug B edge node for a Unified Namespace: births, data by exception, rebirth, the death as the Will." },
        { status: "live", text: "Communication -> Interfaces: the clients, the requests, the writes and the refusals of every way out." },
        { status: "possible", text: "More ways in of the same kind - BACnet, M-Bus - as transports of the device service." },
        { status: "planned", text: "Encrypted ways out: OPC UA with certificates, MQTT with TLS." },
      ],
      links: [
        { label: "The live demo", to: "/demo/" },
        { label: "OPC UA", to: "/protocols/opcua/" },
        { label: "Communication in the guide", to: "/docs/platform/devices/communication/" },
      ],
    },
    sourcesTitle: "Sources",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.mqtt5, SOURCES.opcuaPart3, SOURCES.modbusTcp, SOURCES.ciaCanopen],
  },

  multisite: {
    title: "A network of sites",
    description:
      "Several sites, each with its own Nexus Edge: how they meet above - on a shared broker (a Unified Namespace), in one SCADA, through one AI agent - what each site keeps for itself, and what is not there yet.",
    eyebrow: "Architectures / Many sites",
    h1: "Many sites, each its own master",
    lead: "A company with three workshops, an owner with a house and a holiday home, a service firm with dozens of boiler rooms - each site needs its own control, and someone needs to see them all. Nexus Edge's answer is to keep every site autonomous and let them meet above: on a shared broker, in one SCADA, through one AI agent. What it doesn't do yet is be its own central system over the sites - this page says plainly where that line is.",
    pictureAlt: "Three small floors in front, each with its Nexus Edge cabinet and its machine - a compressor, an oven, an aquarium; from each cabinet's logo an amber arc with a message goes up to one MQTT broker on a tall column behind them, under a gold ring",
    back: "Architectures",
    status,
    contents: "On this page",
    sections: [
      {
        id: "each",
        eyebrow: "Each site",
        title: "The site stays whole",
        paragraphs: [
          "Every site runs its own Nexus Edge with its own devices, processes, safety rules, history and users - exactly as a standalone site. A lost link to the centre takes away the view from above, not the control on site. That is the rule every way of joining them below keeps.",
        ],
        figure: "sites",
        alt: "Three sites at the bottom, each a Nexus Edge with its buses; above them a shared broker (a Unified Namespace) that the sites publish to, and over it a SCADA and an AI agent; the links up go through each site's own guarded conduit",
        see: [{ label: "Standalone site", to: "/architectures/standalone/" }],
      },
      {
        id: "broker",
        eyebrow: "A shared broker",
        title: "Meeting in one namespace",
        paragraphs: [
          "Each site's Nexus Edge publishes to the company's broker as a Sparkplug B edge node - the same group, its own edge node name. A Sparkplug host (a SCADA, a data platform) then sees every site in one tree, learns of a site that dropped off from its death message and gets its full state back from the births when it returns.",
          "Over the internet that link needs encryption, and Nexus Edge's Sparkplug client doesn't configure TLS yet - until it does, the sites reach the broker through a VPN.",
        ],
        see: [
          { label: "The Unified Namespace", to: "/architectures/gateway/#uns" },
          { label: "Remote access", to: "/architectures/network-security/#remote" },
        ],
      },
      {
        id: "scada",
        eyebrow: "One SCADA",
        title: "A server per site, a client for all",
        paragraphs: [
          "A SCADA that speaks OPC UA can hold a connection to each site's OPC UA server and show them side by side. Every site decides on its own what its server shows and which writes it allows. Because the server runs without encryption today, these connections belong inside the company's VPN, never across the open internet.",
        ],
        see: [{ label: "Under SCADA", to: "/architectures/supervised/" }],
      },
      {
        id: "agent",
        eyebrow: "One AI agent",
        title: "Several sites in one conversation",
        paragraphs: [
          "Each Nexus Edge has its own MCP server. An MCP client - Claude Code or another agent - can connect to several of them at once, each with its own token and the access level that site gave it. The agent can then compare the sites' energy, find the one whose heating behaves differently, or propose the same change to each; every proposal is still accepted or refused on its own site.",
        ],
        see: [{ label: "Rights and roles", to: "/architectures/network-security/#rights" }],
      },
      {
        id: "limits",
        eyebrow: "Not yet",
        title: "What there isn't",
        paragraphs: [
          "Nexus Edge has no central instance over other instances today: no shared users across sites, no configuration copied from one site to another, no Dashboard that shows several sites. The shared broker, the SCADA and the AI agent above do that part. A system stamp can carry one site's configuration to a new one by hand.",
        ],
        points: [
          "Users and roles - per site.",
          "Configuration - per site; a system stamp moves it by hand.",
          "A view over many sites - the SCADA or the data platform above, or the AI agent.",
        ],
      },
    ],
    figures: {
      sites: {
        above: "Above",
        scada: "SCADA / data platform",
        agent: "AI agent (MCP)",
        broker: "Shared broker - Unified Namespace",
        site: "Site",
        ne: "Nexus Edge",
        buses: "buses - devices",
        sparkplug: "Sparkplug B",
        mcp: "MCP",
        vpn: "VPN",
      },
    },
    nexus: {
      eyebrow: "In Nexus Edge",
      title: "Where it stands for many sites",
      lead: "Every site is a complete Nexus Edge; the joining is done above it.",
      items: [
        { status: "live", text: "Every site autonomous: its own control, safety rules, history and users." },
        { status: "live", text: "Each site a Sparkplug B edge node of its own name on a shared broker; each an OPC UA server for one SCADA." },
        { status: "live", text: "One AI agent over several sites: an MCP server per site, a token and an access level per site." },
        { status: "live", text: "A system stamp carries a site's configuration to a new machine." },
        { status: "possible", text: "Sites joined over the internet - through a VPN to the broker or the SCADA." },
        { status: "planned", text: "TLS on the Sparkplug and OPC UA links; a public, versioned API for building over many sites." },
      ],
      links: [
        { label: "Integrations and AI", to: "/integrations/" },
        { label: "Connections and MCP", to: "/docs/ai/connections/" },
        { label: "Network and security", to: "/architectures/network-security/" },
      ],
    },
    sourcesTitle: "Sources",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.opcuaPart1, SOURCES.mcp, SOURCES.wireguard, SOURCES.iec62443],
  },
};
