import "server-only";

import { type Entry, readEntries, renderEntry } from "./mdx";

export type CaseStudy = Entry<{
  name: string;
  icon: string;
  line: string;
  facts: Record<string, string>;
  links: Record<string, string>;
}>;

export const caseStudies: CaseStudy[] = readEntries("content/work");

export function renderCaseStudy(study: CaseStudy) {
  return renderEntry(study.body);
}
