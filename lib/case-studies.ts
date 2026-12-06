import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type Entry, readEntries, renderEntry } from "./mdx";

export type CaseStudy = Entry<{
  name: string;
  icon: string;
  line: string;
  facts: Record<string, string>;
  links: Record<string, string>;
}>;

const dir = join(process.cwd(), "content/work");

export const caseStudies: CaseStudy[] = readEntries(
  readdirSync(dir).map((file) => [file, readFileSync(join(dir, file), "utf8")]),
);

export function renderCaseStudy(study: CaseStudy) {
  return renderEntry(study.body);
}
