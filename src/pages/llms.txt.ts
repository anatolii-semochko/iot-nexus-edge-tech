// llms.txt (llmstxt.org) - a short map of the site for AI assistants:
// what Nexus Edge is and where the canonical pages are.
import type { APIRoute } from "astro";
import { t } from "../i18n/ui";

export const GET: APIRoute = ({ site }) => {
  const s = t("en");
  const url = (p: string) => new URL(p, site).href;
  const body = [
    "# Nexus Edge",
    "",
    `> ${s.meta.description}`,
    "",
    "## Pages",
    `- [Capabilities](${url("/capabilities/")}): what the platform can do - any bus and equipment, the price and the scale, reliability, extension; each claim marked live, possible or planned`,
    `- [Buses and protocols](${url("/protocols/")}): the physical layer and the protocol; what Nexus Edge speaks (Modbus RTU / TCP, CAN, MQTT, and outward a Modbus TCP server, a Sparkplug B edge node, an OPC UA server, a CANopen node - live; NMEA 2000 - planned); practical pages: Modbus (${url("/protocols/modbus/")}), MQTT and Sparkplug B (${url("/protocols/mqtt/")}), OPC UA with the demo's PLC (${url("/protocols/opcua/")}), CAN and CANopen (${url("/protocols/can/")})`,
    `- [Integrations and AI](${url("/integrations/")}): outside services, the business's systems, roles, the AI assistant from installation to servicing, MCP; each claim marked live, possible or planned`,
    `- [A system for your equipment](${url("/your-equipment/")}): modernising old machines, upgrading working ones, adapters, one system over scattered ones, sites from scratch; example estimates (a compressor, an injection moulding machine, a boiler room) and how a project goes`,
    `- [Platform](${url("/platform/")}): ${s.platform.lead}`,
    `- [Solutions](${url("/solutions/")}): ${s.solutions.lead}`,
    `- [Hardware](${url("/hardware/")}): ${s.solutions.hardware.lead[0]}`,
    `- [Aquarium systems](${url("/solutions/aquarium/")}): every service of a planted tank, the physical build, the light by Wh per day, a year of autonomy`,
    `- [Wh a day: the light as a dose](${url("/solutions/aquarium/light-dose/")}): why aquarium light is counted as a daily energy dose, independent of the fixture`,
    `- [For aquarium equipment makers](${url("/solutions/aquarium/for-makers/")}): devices as Library packages, a controller for a product line, simulation before hardware, AI, the light as Wh a day`,
    `- [Metal shop](${url("/solutions/factory/")}): a small factory on simulated equipment - the CNC line, anodizing, the oven, the chemistry, run to plan`,
    `- [Library](${url("/library/")}): ${s.library.lead}`,
    `- [Docs](${url("/docs/")}): how to work with the system`,
    `- [Live demo](${url("/demo/")}): ${s.demo.lead}`,
    `- [Why Nexus Edge](${url("/why/")}): the problem, the requirements, the options that existed and the decisions behind the platform`,
    `- [Author](${url("/author/")}): ${s.author.tagline}`,
    `- [The author's education and awards](${url("/author/documents/")}): the systems engineer's diploma of Lviv Polytechnic, the school awards in radio electronics and informatics`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
