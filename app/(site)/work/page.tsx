import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/site/PageHead";
import { TextLink } from "@/components/site/TextLink";
import { work } from "@/content/home";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Work",
  description:
    "Products I started and built end to end, and client work: what each one is, why it exists and what I did.",
  path: "/work",
  image: null,
});

export default function WorkPage() {
  return (
    <>
      <PageHead
        back={{ href: "/", label: "Daniel Fadamitan" }}
        title="Work"
        subtitle="Products I started and saw through, and the web side of a delivery platform"
      />

      <section className="section" aria-label="Work">
        <div className="stack work-list">
          {work.map((entry) => (
            <article key={entry.slug}>
              <Image
                className="item-icon"
                src={entry.icon}
                alt=""
                width={18}
                height={18}
              />
              <TextLink
                href={entry.href ?? `/work/${entry.slug}`}
                arrow={entry.href ? "external" : "forward"}
              >
                {entry.name}
              </TextLink>
              {entry.origin === "client" && <span className="tag">Client</span>}
              <p>{entry.story}</p>
              <div className="mono-meta">{entry.meta}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
