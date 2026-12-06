import type { MDXComponents } from "mdx/types";
import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import type { Img } from "@/content/types";
import { Section } from "../site/Section";
import { isExternal, TextLink } from "../site/TextLink";
import { CopyButton } from "./CopyButton";
import { Figure } from "./Figure";
import { Loop } from "./Loop";
import { Switcher } from "./Switcher";
import { ZoomImage } from "./ZoomImage";

type Numbered = { n: string; caption: string };

function Story({
  follow,
  children,
}: {
  follow?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={follow ? "section with-note follow" : "section with-note"}>
      {children}
    </div>
  );
}

function Shot({
  caption,
  n,
  wide,
  lead,
  ...image
}: Img & Numbered & { wide?: boolean; lead?: boolean }) {
  return (
    <Figure n={Number(n)} caption={caption} wide={wide}>
      <div className="frame">
        <ZoomImage
          {...image}
          sizes="(max-width: 720px) 100vw, 880px"
          loading={lead ? "eager" : "lazy"}
          fetchPriority={lead ? "high" : "auto"}
        />
      </div>
    </Figure>
  );
}

function Pair({ images, caption, n }: Numbered & { images: [Img, Img] }) {
  return (
    <Figure n={Number(n)} caption={caption} wide>
      <div className="pair">
        {images.map((image) => (
          <div key={image.src} className="frame">
            <ZoomImage {...image} sizes="(max-width: 720px) 100vw, 440px" />
          </div>
        ))}
      </div>
    </Figure>
  );
}

function LoopFigure({
  caption,
  n,
  ...loop
}: Numbered & React.ComponentProps<typeof Loop>) {
  return (
    <Figure n={Number(n)} caption={caption}>
      <Loop {...loop} />
    </Figure>
  );
}

function Switch({
  items,
  caption,
  n,
}: Numbered & { items: { label: string; image: Img }[] }) {
  return (
    <Figure n={Number(n)} caption={caption}>
      <Switcher items={items} />
    </Figure>
  );
}

export function demoFigure(demos: Record<string, ReactNode>) {
  return function Demo({
    id,
    caption,
    n,
    wide,
  }: Numbered & { id: string; wide?: boolean }) {
    return (
      <Figure n={Number(n)} caption={caption} wide={wide}>
        {demos[id]}
      </Figure>
    );
  };
}

function Code({
  file,
  lang,
  code,
  caption,
}: {
  file: string;
  lang: string;
  code: string;
  caption?: string;
}) {
  return (
    <figure className="code-block">
      <header>
        <span>
          {file} · {lang}
        </span>
        <CopyButton text={code} />
      </header>
      <pre>
        <code>{code}</code>
      </pre>
      {caption && <figcaption className="caption">{caption}</figcaption>}
    </figure>
  );
}

function Terminal({ text }: { text: string }) {
  return (
    <pre className="terminal">
      {text.split("\n").map((line, i) => (
        <div key={`${i}-${line}`} className={i === 0 ? "prompt" : undefined}>
          {line}
        </div>
      ))}
    </pre>
  );
}

function Points({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <Section id="points" label={heading}>
      <ol className="numbered">
        {Children.toArray(children)
          .filter(isValidElement<{ index?: number }>)
          .map((child, index) => cloneElement(child, { index }))}
      </ol>
    </Section>
  );
}

function Point({
  title,
  index = 0,
  children,
}: {
  title: string;
  index?: number;
  children: ReactNode;
}) {
  return (
    <li>
      <span className="num" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3>{title}</h3>
      {children}
    </li>
  );
}

export const mdxComponents: MDXComponents = {
  Story,
  Shot,
  Pair,
  Loop: LoopFigure,
  Switch,
  Code,
  Terminal,
  Points,
  Point,
  h2: (props) => <h2 className="section-label" {...props} />,
  a: ({ href = "", children }) => (
    <TextLink
      href={href}
      arrow={isExternal(href) ? "external" : "forward"}
      dashed
    >
      {children}
    </TextLink>
  ),
};
