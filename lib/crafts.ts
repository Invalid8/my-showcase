import "server-only";

import type { ReactNode } from "react";
import { demoFigure } from "@/components/blocks/Mdx";
import { type Entry, readEntries, renderEntry } from "./mdx";

export type Craft = Entry<{
  title: string;
  blurb: string;
  tags: string[];
  line: string;
  intro: string;
}>;

export const crafts: Craft[] = readEntries("content/crafts");

export function craftNumber(craft: Craft) {
  return String(craft.order).padStart(2, "0");
}

export function renderCraft(craft: Craft, demos: Record<string, ReactNode>) {
  return renderEntry(craft.body, { Demo: demoFigure(demos) });
}
