import type { Code, Root, RootContent } from "mdast";
import type { MdxJsxAttribute, MdxJsxFlowElement } from "mdast-util-mdx-jsx";

const figures = new Set(["Shot", "Pair", "Loop", "Switch", "Demo"]);

type Attrs = Record<string, string | true | undefined>;

function attributes(attrs: Attrs): MdxJsxAttribute[] {
  return Object.entries(attrs)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => ({
      type: "mdxJsxAttribute",
      name,
      value: value === true ? null : value,
    }));
}

function element(
  name: string,
  attrs: Attrs,
  children: MdxJsxFlowElement["children"] = [],
): MdxJsxFlowElement {
  return {
    type: "mdxJsxFlowElement",
    name,
    attributes: attributes(attrs),
    children,
  };
}

function parseMeta(meta: string | null | undefined): Attrs {
  const attrs: Attrs = {};
  for (const [, key, quoted, bare] of (meta ?? "").matchAll(
    /(\w+)=(?:"([^"]*)"|(\S+))/g,
  )) {
    attrs[key] = quoted ?? bare;
  }
  return attrs;
}

function fence(node: Code): MdxJsxFlowElement {
  if (node.lang === "terminal")
    return element("Terminal", { text: node.value });
  return element("Code", {
    lang: node.lang ?? "text",
    code: node.value,
    ...parseMeta(node.meta),
  });
}

export function remarkStory() {
  return (tree: Root) => {
    const out: RootContent[] = [];
    let figure = 0;
    let lead = true;

    for (let i = 0; i < tree.children.length; i++) {
      const node = tree.children[i];

      if (node.type === "heading" && node.depth === 2) {
        const next = tree.children[i + 1];
        const body = next?.type === "paragraph" ? [next] : [];
        i += body.length;
        out.push(element("Story", {}, [node, ...body]));
      } else if (node.type === "paragraph") {
        out.push(element("Story", { follow: true }, [node]));
      } else if (node.type === "code") {
        out.push(fence(node));
      } else if (
        node.type === "mdxJsxFlowElement" &&
        node.name &&
        figures.has(node.name)
      ) {
        figure++;
        node.attributes.push(
          ...attributes({
            n: String(figure),
            lead: node.name === "Shot" && lead ? true : undefined,
          }),
        );
        if (node.name === "Shot") lead = false;
        out.push(node);
      } else {
        out.push(node);
      }
    }

    tree.children = out;
  };
}
