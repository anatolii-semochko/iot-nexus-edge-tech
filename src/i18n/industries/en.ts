// The industries block in English (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const en: IndustriesContent = {
  problem: "The task",
  does: "What Rasbora does",
  items: [
    {
      title: "Cold chain and food",
      problem: "A cold room that quietly warmed up overnight means written-off goods and trouble at an audit. Temperature logs for HACCP are still often kept by hand.",
      does: [
        "Every room's temperature without a break, an alarm the moment it leaves its limits",
        "The audit's log builds itself - every value and every action with its time and author",
        "The cooling compressors by the tariff, with cold stored before the dear hours",
        "The AI notices a room that started to hold the cold worse, before a failure",
      ],
      links: [
        { label: "An alarm's life", to: "/engineers/data-flow/#alarm" },
        { label: "Works without the internet", to: "/architectures/standalone/#internet" },
      ],
      image: "A cold store: four cold rooms with frost on the doors, one door lit amber, two condensing units, a temperature chart on a board; an operator.",
    },
    {
      title: "Logistics and warehouses",
      problem: "Big warehouses and vehicle fleets mean climate zones, chargers, gates and lighting run by separate systems that know nothing about one another.",
      does: [
        "The zones' climate and light by schedule and occupancy",
        "Vehicle charging in the cheap hours, never above the connection's power",
        "Gates, sensors and alarms in one picture",
        "Many sites - one interface with rights for each",
      ],
      links: [
        { label: "All buses in one model", to: "/architectures/controller/#star" },
        { label: "Several sites together", to: "/architectures/multisite/" },
      ],
      image: "A warehouse: pallet racks, a forklift on charge, a bright and a dim light bar, PV panels on the back wall over a roller door, rays to the Rasbora cabinet.",
    },
    {
      title: "Water and pumping stations",
      problem: "A pump running dry or against a closed valve dies in minutes, and a station is often noticed only when the water stops.",
      does: [
        "Levels, pressure and the pumps' current without a break - dry running and jams seen at once",
        "Protection at the node: the pump stops by itself, even with no link",
        "Pumps taking turns, even wear",
        "Energy by the tariff: the reservoirs filled in the cheap hours",
      ],
      links: [
        { label: "The node and its firmware", to: "/hardware/#node" },
        { label: "What stays with the node and the PLC", to: "/architectures/controller/#levels" },
      ],
      image: "A pumping station: a reservoir with a level gauge, two pumps with pipes, pressure gauges on the outlets, rays to the Rasbora cabinet.",
    },
    {
      title: "Labs, pharma and winemaking",
      problem: "Here precision and proof matter: the fermentation temperature, the time, the order of the steps - and the answer to \"who changed what, and when\".",
      does: [
        "Precise control of temperatures and processes with a log of every action",
        "The whole system simulated before the hardware - a recipe checked with no risk to a batch",
        "Roles and rights: the operator sees theirs, the technologist theirs",
        "The AI watches the curves and explains a drift",
      ],
      links: [
        { label: "A command's way, step by step", to: "/engineers/data-flow/#command" },
        { label: "Rights of people and programs", to: "/architectures/network-security/#rights" },
      ],
      image: "Three stainless fermentation tanks, a lab bench with flasks and a screen of curves, an operator; rays to the Rasbora cabinet.",
    },
  ],
  sourcesTitle: "Sources",
};
