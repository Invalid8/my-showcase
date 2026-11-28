import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { evaluate } from "@mdx-js/mdx";
import { createElement } from "react";
import * as runtime from "react/jsx-runtime";
import { parse } from "yaml";
import { mdxComponents } from "@/components/blocks/Mdx";
import { remarkStory } from "./remark-story";

export type CaseStudy = {
  slug: string;
  name: string;
  icon: string;
  line: string;
  order: number;
  facts: Record<string, string>;
  links: Record<string, string>;
  body: string;
};

const dir = join(process.cwd(), "content/work");

function read(file: string): CaseStudy {
  const source = readFileSync(join(dir, file), "utf8");
  const [, front, body] =
    source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!front) throw new Error(`content/work/${file} has no frontmatter`);
  return { slug: file.replace(/\.mdx$/, ""), ...parse(front), body };
}

export const caseStudies: CaseStudy[] = readdirSync(dir)
  .filter((file) => file.endsWith(".mdx"))
  .map(read)
  .sort((a, b) => a.order - b.order);

export async function renderCaseStudy(study: CaseStudy) {
  const { default: Content } = await evaluate(study.body, {
    ...runtime,
    remarkPlugins: [remarkStory],
  });
  return createElement(Content, { components: mdxComponents });
}
