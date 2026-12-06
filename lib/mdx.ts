import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import { createElement } from "react";
import * as runtime from "react/jsx-runtime";
import { parse } from "yaml";
import { mdxComponents } from "@/components/blocks/Mdx";
import { remarkStory } from "./remark-story";

export type Entry<T> = T & { slug: string; order: number; body: string };

export function readEntries<T>(folder: string): Entry<T>[] {
  const dir = join(process.cwd(), folder);
  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const source = readFileSync(join(dir, file), "utf8");
      const [, front, body] =
        source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
      if (!front) throw new Error(`${folder}/${file} has no frontmatter`);
      return { slug: file.replace(/\.mdx$/, ""), ...parse(front), body };
    })
    .sort((a, b) => a.order - b.order);
}

export async function renderEntry(
  body: string,
  components: MDXComponents = {},
) {
  const { default: Content } = await evaluate(body, {
    ...runtime,
    remarkPlugins: [remarkStory],
  });
  return createElement(Content, {
    components: { ...mdxComponents, ...components },
  });
}
