import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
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

const dir = join(process.cwd(), "content/crafts");

export const crafts: Craft[] = readEntries(
  readdirSync(dir).map((file) => [file, readFileSync(join(dir, file), "utf8")]),
);

export function craftNumber(craft: Craft) {
  return String(craft.order).padStart(2, "0");
}

export function renderCraft(craft: Craft, demos: Record<string, ReactNode>) {
  return renderEntry(craft.body, { Demo: demoFigure(demos) });
}
