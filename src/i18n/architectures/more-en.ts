// The Architectures section's second stage (2026-12-19): the gateway and the network of sites.
import type { ArchMore } from "./types";
import { SOURCES } from "./sources";

const status = { live: "Implemented", possible: "Possible", planned: "Planned" } as const;

export const moreEn: ArchMore = {
  gateway: {
    title: "A gateway between protocols",
    description:
      "Rasbora as a gateway: what comes in over Modbus, CAN, CANopen or MQTT goes out over OPC UA, Sparkplug B, Modbus TCP or CANopen - through one device model, with the names, units and rights of the site; a Unified Namespace fed by the edge; how fast and how far it goes.",
    eyebrow: "Architectures / Gateway",
    h1: "In over one protocol, out over another",
    lead: "The meter speaks Modbus, the compressor CANopen, the sensors send over Wi-Fi. The SCADA understands OPC UA, and the data platform waits for MQTT. Rasbora stands between them: it reads them all and answers each in its own language.",
    pictureAlt: "Devices of different buses at the left - an energy meter on a post, a compressor, a small wireless node - linked by thin red lines to the Rasbora cabinet's logo; at the right an amber arc with messages goes up to an MQTT broker under a gold ring, and a green arc to a SCADA screen",
    back: "Architectures",
    status,
    contents: "On this page",
    sections: [
      {
        id: "bridge",
        eyebrow: "One model in the middle",
        title: "First understand, then pass on",
        paragraphs: [
          "A simple converter copies the number from register 40001 onwards. What it means, everyone who receives it has to know. Rasbora works that out first: this is a temperature in degrees, this is a power in kilowatts, this is a relay with its limits. What goes out already makes sense.",
        ],
        points: [
          "A value read once goes out every way: OPC UA, Sparkplug B, Modbus TCP and CANopen.",
          "Replaced the meter with another maker's? To Rasbora it is the same device, and the SCADA notices nothing.",
        ],
        figure: "bridge",
        alt: "Left - the ways in: Modbus RTU / TCP, CAN nodes, CANopen, MQTT nodes; in the middle - Rasbora's device model (a value with its unit, time, rights); right - the ways out: OPC UA server, Sparkplug B edge node, Modbus TCP server, CANopen node",
        see: [{ label: "The ways in: buses and protocols", to: "/protocols/" }],
      },
      {
        id: "uns",
        eyebrow: "Unified Namespace",
        title: "One place where the whole plant is seen",
        paragraphs: [
          "When every system is linked to every other, wires and settings multiply. A Unified Namespace does it differently: everyone publishes their current state in one place, usually an MQTT broker, and takes the others' state from there.",
          "Sparkplug B gives that place its rules. A newcomer learns the whole state at once, and when someone is gone, everyone knows. Rasbora joins as a Sparkplug B edge node.",
        ],
        points: [
          "It sends only what changed. When asked, it repeats the full state.",
          "It takes commands only where they are allowed, as the user you chose.",
          "The data's address: spBv1.0 / <group> / NDATA | DDATA ... / <edge node> / [<device>]. You name the group and the edge node.",
        ],
        picture: "uns",
        alt: "In the middle a broker under a gold ring; on the left the Rasbora cabinet and an oven give it their state, on the right a screen and a phone take it from there; they are not linked to one another",
        see: [{ label: "MQTT and Sparkplug B", to: "/protocols/mqtt/#sparkplug" }],
      },
      {
        id: "maps",
        eyebrow: "What a map decides",
        title: "Each sees only its own part",
        paragraphs: [
          "A gateway that opens everything is a hole. So every way out of Rasbora has its own map: what to show and what may be changed.",
        ],
        points: [
          "Which devices are seen, and under which names (OPC UA, Sparkplug) or addresses (Modbus, CANopen).",
          "The scale, where a protocol carries only whole numbers.",
          "Writing, for each value separately. It is off at first.",
          "You edit the map in the settings, and Rasbora checks it before saving.",
        ],
        picture: "maps",
        alt: "Four coloured cubes, the site's values, before the Rasbora cabinet; the left screen shows three of them, the right one shows one, and the red cube under a padlock is seen by nobody",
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
          "A value's way has two steps. First Rasbora reads the device over its bus, then it refreshes the values on the ways out: once a second by default, and you can change that.",
        ],
        points: [
          "For a dispatcher, reports, energy and a data platform this is enough.",
          "Stopping a machine in milliseconds is the job of a wire or a PLC. Such a signal never goes through a gateway.",
        ],
        picture: "timing",
        alt: "Behind, the Rasbora cabinet sends data to a screen, a clock over the line; in front, an emergency stop button is joined to a compressor by its own red cable, past the gateway",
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
      eyebrow: "In Rasbora",
      title: "What works now and what is ahead",
      lead: "In the demo the grid meter (Modbus), the compressor (CANopen) and the oven's PLC go out over all four interfaces at once.",
      items: [
        { status: "live", text: "Four ways in (Modbus RTU / TCP, CAN, CANopen, MQTT) and four ways out (OPC UA, Sparkplug B, Modbus TCP, CANopen)." },
        { status: "live", text: "A value is read once, and every way out shows the same." },
        { status: "live", text: "A map for each way out: names, addresses, scale, permission to write." },
        { status: "live", text: "A Sparkplug B edge node for a Unified Namespace: the full state at the start, then only changes, a message when it is gone." },
        { status: "live", text: "The page Communication -> Interfaces: who connected to each way out, what they asked for and wrote, what they were refused." },
        { status: "possible", text: "Other ways in, such as BACnet or M-Bus: each needs a transport added to the device service." },
        { status: "planned", text: "Encrypted ways out: OPC UA with certificates, MQTT with TLS." },
      ],
      links: [
        { label: "The live demo", to: "/demo/" },
        { label: "OPC UA", to: "/protocols/opcua/" },
        { label: "What goes through which channel", to: "/engineers/data-flow/#channels" },
      ],
    },
    sourcesTitle: "Sources",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.mqtt5, SOURCES.opcuaPart3, SOURCES.modbusTcp, SOURCES.ciaCanopen],
  },

  multisite: {
    title: "A network of sites",
    description:
      "Several sites, each with its own Rasbora: how to see them all - on your own Rasbora's screen, on a shared broker (a Unified Namespace), in one SCADA or through an AI agent. What each site decides by itself and what isn't there yet.",
    eyebrow: "Architectures / Many sites",
    h1: "Many sites, each its own master",
    lead: "Three workshops, a house and a holiday home, a service firm's dozens of boiler rooms. Each site works by itself, but someone has to see them all. Here are four ways to do it, and an honest word on what isn't there yet.",
    pictureAlt: "Three small floors in front, each with its Rasbora cabinet and its machine - a compressor, an oven, an aquarium; from each cabinet's logo an amber arc with a message goes up to one MQTT broker on a tall column behind them, under a gold ring",
    back: "Architectures",
    status,
    contents: "On this page",
    sections: [
      {
        id: "each",
        eyebrow: "Each site",
        title: "A site works by itself",
        paragraphs: [
          "Every site has its own Rasbora, with its own devices, processes, safety rules, history and users. If the link to the centre is lost, the site just can't be seen from above. Control on site goes on. This rule holds for all four ways below.",
        ],
        alt: "Three sites at the bottom, each with its own Rasbora; a protected channel (VPN or HTTPS) leads up from them to three places: a shared broker with a SCADA or a data platform, your Rasbora and an AI agent",
        figure: "sites",
        see: [{ label: "Segments of one site", to: "/architectures/reliability/#segments" }, { label: "Standalone site", to: "/architectures/standalone/" }],
      },
      {
        id: "link",
        eyebrow: "One Rasbora for the others",
        title: "Remote sites on your screen",
        paragraphs: [
          "A Rasbora at another site sends its reports to yours: readings, problems, work due. A controller of another make can do the same. Aquariums are the first to use it: near and far ones stand in one list and open the same way.",
        ],
        points: [
          "The remote side always starts the connection, over HTTPS and with its own key. No ports are opened there and no VPN is needed.",
          "It picks up your changes with the answer.",
          "The link is gone? You see the last state, and your change waits.",
          "Your change won't overwrite what was changed on site in the meantime.",
        ],
        note: "We checked this on two computers: a Raspberry Pi 4 sent its reports to a laptop. Its ten aquariums took their places in the park beside the local ones. We cut the link for two minutes and changed the settings of two aquariums. Once it was back, one change was applied in about half a minute. The Raspberry Pi refused the other, because the same setting had been changed on site meanwhile. The check ran in a home network, without HTTPS.",
        picture: "link",
        alt: "A person at a screen with three coloured tiles; two remote sites - an aquarium with a Rasbora cabinet and an oven with another make of controller - send their reports to this screen",
        see: [
          { label: "The aquarium park", to: "/solutions/aquarium/#park" },
          { label: "How it is set up", to: "/docs/modules/aquarium/park/" },
          { label: "The centre asks, the segment decides: the check", to: "/architectures/reliability/#checked" },
        ],
      },
      {
        id: "broker",
        eyebrow: "A shared broker",
        title: "Every site on the company's broker",
        paragraphs: [
          "Each Rasbora publishes its data on the company's broker as a Sparkplug B edge node: the group is shared, the node's name is its own. A SCADA or a data platform sees every site in one tree.",
        ],
        points: [
          "A site lost its connection: the broker says so.",
          "A site is back: it sends its full state.",
          "Rasbora can't encrypt this link yet, so over the internet it goes only through a VPN.",
        ],
        picture: "broker",
        alt: "Three Rasbora cabinets; two send messages to the company's broker, the third one's line is broken, and its tile on the screen beside is red",
        see: [
          { label: "The Unified Namespace", to: "/architectures/gateway/#uns" },
          { label: "Remote access", to: "/architectures/network-security/#remote" },
        ],
      },
      {
        id: "scada",
        eyebrow: "One SCADA",
        title: "One SCADA reads every site",
        paragraphs: [
          "Each site runs its own OPC UA server; the SCADA connects to all of them and shows them side by side. What to show and what may be changed, each site decides.",
        ],
        points: [
          "The OPC UA server has no encryption yet. These connections belong in the company's VPN, not on the open internet.",
        ],
        picture: "scada",
        alt: "A dispatcher at a large screen; from the cabinet of each of three sites its own protected line with a padlock leads to it",
        see: [{ label: "Under SCADA", to: "/architectures/supervised/" }],
      },
      {
        id: "agent",
        eyebrow: "One AI agent",
        title: "Ask about all the sites at once",
        paragraphs: [
          "Every Rasbora has its own MCP server. An AI agent, Claude Code for example, can connect to several at the same time. For each site it has a separate key and the permissions that site gave it.",
        ],
        points: [
          "Compare how much energy the sites use.",
          "Find the one whose heating behaves differently.",
          "Propose the same change to each. At the Confirm level a person on that site accepts or refuses it.",
        ],
        picture: "agent",
        alt: "The AI above three sites; a line of its own leads to each cabinet, and on each hangs a key of a different colour",
        see: [{ label: "Rights and roles", to: "/architectures/network-security/#rights" }, { label: "AI permissions and safeguards", to: "/ai-control/" }],
      },
      {
        id: "limits",
        eyebrow: "Not yet",
        title: "What isn't there yet",
        paragraphs: [
          "Some of the work for many sites still has to be done on each one separately.",
        ],
        points: [
          "Only aquariums come together on one screen; energy and heating don't yet. For those there is a SCADA, a data platform or an AI agent.",
          "There are no shared users: people and roles are added on each site.",
          "Settings aren't copied by themselves. You can move them by hand: take a system snapshot and load it on the new site.",
        ],
      },
    ],
    figures: {
      sites: {
        above: "Where all are seen",
        scada: "SCADA / data platform",
        main: "Your Rasbora",
        agent: "AI agent",
        channel: "Protected channel: VPN or HTTPS",
        toScada: "Sparkplug B / OPC UA",
        toMain: "reports",
        mcp: "MCP",
        site: "Site",
        ne: "Rasbora",
        buses: "its own buses and devices",
      },
    },
    nexus: {
      eyebrow: "In Rasbora",
      title: "What works now and what is ahead",
      lead: "Every site has a complete Rasbora. Joining them only adds the view from above.",
      items: [
        { status: "live", text: "Every site works by itself: its own control, safety rules, history and users." },
        { status: "live", text: "Remote aquariums on your screen: state, work, problems and settings. Over HTTPS, with no open ports on their side." },
        { status: "live", text: "Sites on a shared broker, each under its own name; an OPC UA server on each for one SCADA." },
        { status: "live", text: "One AI agent for several sites, with a separate key and access level for each." },
        { status: "live", text: "A system snapshot carries a site's settings to a new computer." },
        { status: "possible", text: "Joining sites over the internet: a VPN to the broker or the SCADA." },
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
