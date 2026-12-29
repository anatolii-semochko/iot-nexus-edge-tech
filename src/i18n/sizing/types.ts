import type { Element, PresetKey, Profile, SizingInputs, Tariff } from "../../data/energy-sizing";
import type { CalcPageContent } from "../calc-page";

export interface CalcText {
  presetsLabel: string;
  presets: Record<PresetKey, string>;
  groups: Record<"use" | "grid" | Element, string>;
  fields: Record<Exclude<keyof SizingInputs, never>, string>;
  profiles: Record<Profile, string>;
  tariffs: Record<Tariff, string>;
  units: Record<Element, string>;
  total: string;
  noLimit: string;
  never: string;
  failed: string;
  tiles: Record<"before" | "after" | "invest" | "payback" | "own", string>;
  over: string; // {h}
  chart: Record<"title" | "axis" | "saving" | "cost" | "net" | "best" | "now" | "perMonth" | "table", string>;
  verdict: Record<"best" | "even" | "more" | "none", string>; // {size} {unit} {net} {price}
}
export interface SizingContent extends CalcPageContent {
  calc: CalcText;
}
