export type Tool = {
  name: string;
  href?: string;
  icon?: string;
};

export type ToolGroup = {
  label: string;
  tools: Tool[];
};

export type WorkEntry = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  origin: "mine" | "client";
  story: string;
  meta: string;
  href?: string;
};

export type Contact = {
  label: string;
  href: string;
};

export type Img = { src: string; alt: string; width: number; height: number };

export type Block =
  | {
      type: "text";
      heading?: string;
      body: string;
      note?: string;
      link?: { label: string; href: string };
    }
  | { type: "image"; image: Img; caption: string; wide?: boolean }
  | { type: "pair"; images: [Img, Img]; caption: string }
  | {
      type: "loop";
      src: string;
      narrow?: string;
      poster: string;
      label: string;
      caption: string;
      phone?: boolean;
      width?: number;
    }
  | {
      type: "switch";
      items: { label: string; image: Img }[];
      caption: string;
    }
  | { type: "code"; file: string; lang: string; code: string; caption?: string }
  | { type: "terminal"; lines: string[] }
  | { type: "list"; heading?: string; items: { title: string; body: string }[] }
  | { type: "quote"; text: string; source: string }
  | { type: "demo"; id: string; caption: string; wide?: boolean };
