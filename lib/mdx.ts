import "server-only";

import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import { createElement } from "react";
import * as runtime from "react/jsx-runtime";
import { parse } from "yaml";
import { mdxComponents } from "@/components/blocks/Mdx";
import { remarkStory } from "./remark-story";

export type Entry<T> = T & { slug: string; order: number; body: string };

export function readEntries<T>(files: [string, string][]): Entry<T>[] {
  return files
    .filter(([file]) => file.endsWith(".mdx"))
    .map(([file, source]) => {
      const [, front, body] =
        source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
      if (!front) throw new Error(`${file} has no frontmatter`);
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
