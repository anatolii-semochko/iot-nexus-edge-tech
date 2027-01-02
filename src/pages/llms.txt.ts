// llms.txt (llmstxt.org) - a short map of the site for AI assistants:
// what Rasbora is and where the canonical pages are.
import type { APIRoute } from "astro";
import { solutions } from "../i18n/solutions";
import { t } from "../i18n/ui";

export const GET: APIRoute = ({ site }) => {
  const s = t("en");
  const url = (p: string) => new URL(p, site).href;
  const body = [
    "# Rasbora",
    "",
    `> ${s.meta.description}`,
    "",
    "## Pages",
    `- [Capabilities](${url("/capabilities/")}): what the platform can do - any bus and equipment, the price and the scale, reliability, extension; each claim marked live, possible or planned`,
    `- [Buses and protocols](${url("/protocols/")}): the physical layer and the protocol; what Rasbora speaks (Modbus RTU / TCP, CAN, MQTT, and outward a Modbus TCP server, a Sparkplug B edge node, an OPC UA server, a CANopen node - live; NMEA 2000 - planned); practical pages: Modbus (${url("/protocols/modbus/")}), MQTT and Sparkplug B (${url("/protocols/mqtt/")}), OPC UA with the demo's PLC (${url("/protocols/opcua/")}), CAN and CANopen (${url("/protocols/can/")})`,
    `- [Architectures](${url("/architectures/")}): where Rasbora stands in a control system - a standalone site (${url("/architectures/standalone/")}), the centre of control over its buses, a PLC and CANopen machines (${url("/architectures/controller/")}), a node under a SCADA / MES over OPC UA, Modbus TCP, Sparkplug B and CANopen (${url("/architectures/supervised/")}); a gateway between protocols and a Unified Namespace (${url("/architectures/gateway/")}), a network of sites (${url("/architectures/multisite/")}); reliability - what works when the central computer stops, a site split into independent segments, a duplicated centre planned but not there (${url("/architectures/reliability/")}); the network and security - zones, ports, rights, writes from outside, remote access, encryption (${url("/architectures/network-security/")})`,
    `- [Integrations and AI](${url("/integrations/")}): outside services, the business's systems, roles, notifications (the interface, a node's sound, email, Telegram, a signed webhook), the AI assistant from installation to servicing, MCP; each claim marked live, possible or planned`,
    `- [A system for your equipment](${url("/your-equipment/")}): modernising old machines, upgrading working ones, adapters, one system over scattered ones, sites from scratch; example estimates (a compressor, an injection moulding machine, a boiler room) and how a project goes`,
    `- [Platform](${url("/platform/")}): ${s.platform.lead}`,
    `- [What happens at a failure](${url("/architectures/")}#failures): the internet, the computer, a node, a bus, a process or the SCADA gone - who notices and what keeps working; the measured tick`,
    `- [Processes](${url("/processes/")}): the control logic - one shared tick (a second; 0.5 to 5 s can be set), controllable / permanent / simulation processes, the tasks they take, the Library's 20 ready kinds, a complete process of one's own in TypeScript, the limits`,
    `- [Fast control](${url("/processes/fast-control/")}): when the tick is too slow - a process woken by an event, a loop in a node, a PLC or a service of its own behind a device's registers, what to mind (one master on a line, a stop that is safe), the measured evenness of an ordinary Linux`,
    `- [For integrators and engineers](${url("/engineers/")}): the repositories (the core, open and private projects), what each container is built from, a package's files and who reads them, sample code of a node, a device, a process, its settings and panel, the ready methods, the daily work, the first commands`,
    `- [How the parts exchange data](${url("/engineers/data-flow/")}): the channels (EdgeX, HTTP, RabbitMQ, Redis, WebSocket), a value up, a command down with its four checks, a process's turn, an alarm, a changed setting, what is lost when a link breaks`,
    `- [AI permissions and safeguards](${url("/ai-control/")}): the seven layers between the AI assistant and the equipment - roles, Off / Confirm / Auto, proposals that expire and are checked again, value limits, manual control, the node's own shut-off, the log - and what they do not guarantee`,
    `- [Learning from its own data](${url("/learning-from-data/")}): one loop in seven steps - the forecast and the fact recorded, the forecasts corrected, the day reviewed in money, day notes, similar days, the plan, the AI reading the log; three real days from the demo; what it does not do`,
    `- [Energy system calculator](${url("/energy-sizing/")}): how many panels, turbines and batteries a site needs - the grid connection, the tariff and the consumption with a real year of hourly prices, sun and wind; the best size, the payback, what decides, the limits`,
    `- [Heating planned ahead](${url("/heating-planning/")}): a thermostat and a timetable against a plan over prices, weather, sun, tanks, the rooms' own warmth and people; a calculator over a real year - four ways to run the same equipment, how many litres / heat pumps / panels pay; the limits`,
    `- [Solutions](${url("/solutions/")}): ${solutions("en").lead}`,
    `- [Hardware](${url("/hardware/")}): ${s.solutions.hardware.lead[0]}`,
    `- [Aquarium systems](${url("/solutions/aquarium/")}): every service of a planted tank, the physical build, the light by Wh per day, a year of autonomy, all the aquariums - near and remote - on one screen (#park)`,
    `- [Wh a day: the light as a dose](${url("/solutions/aquarium/light-dose/")}): why aquarium light is counted as a daily energy dose, independent of the fixture`,
    `- [For aquarium equipment makers](${url("/solutions/aquarium/for-makers/")}): a new feature in an existing device, shared control, the customers' aquariums on one screen (a controller of any make can report), a modular line, AI at every level, what is live and what is simulated`,
    `- [For machine renovators](${url("/your-equipment/for-renovators/")}): new control for used machines sold on - a screw compressor as the example with its parts and prices, three levels, safety and the EU machinery regulation`,
    `- [Metal shop](${url("/solutions/factory/")}): a small factory on simulated equipment - the CNC line, anodizing, the oven, the chemistry, run to plan`,
    `- [Library](${url("/library/")}): ${s.library.lead}`,
    `- [Docs](${url("/docs/")}): how to work with the system`,
    `- [Live demo](${url("/demo/")}): ${s.demo.lead}`,
    `- [Why Rasbora](${url("/why/")}): the problem, the requirements, the options that existed and the decisions behind the platform`,
    `- [Author](${url("/author/")}): ${s.author.name}, ${s.author.role} - ${s.author.tagline}`,
    `- [The author's profile as plain text](${url("/author.md")}): the same facts in one file - experience, skills, repositories, education`,
    `- [The author's education and awards](${url("/author/documents/")}): the systems engineer's diploma of Lviv Polytechnic, the school awards in radio electronics and informatics`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
