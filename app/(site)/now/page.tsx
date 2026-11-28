import type { Metadata } from "next";
import { Lately, Latest, NowStatus, YearGraph } from "@/components/now/Now";
import { PageHead } from "@/components/site/PageHead";
import { now as nowLines } from "@/content/home";
import { getNow } from "@/lib/now";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export const metadata: Metadata = createPageMetadata({
  title: "Now",
  description:
    "What I'm doing right now and what I did before, kept up to date from my own repos.",
  path: "/now",
  image: null,
});

const long = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

const dayMonth = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

export default async function NowPage() {
  const now = await getNow();

  return (
    <>
      <PageHead
        back={{ href: "/", label: "Daniel Fadamitan" }}
        title="Now"
        subtitle="What I'm doing, kept up to date by itself, and what I did before."
      >
        {now?.latest && <NowStatus at={now.latest.at} prefix="Updated" />}
      </PageHead>

      <section className="section now-flow" aria-labelledby="right-now">
        <h2 id="right-now" className="section-label">
          Right now
        </h2>
        <p>{nowLines[0]}</p>
        {now?.latest && <Latest latest={now.latest} />}
      </section>

      {now ? (
        <>
          <section className="section now-flow" aria-labelledby="this-year">
            <h2 id="this-year" className="section-label">
              This year
            </h2>
            <YearGraph now={now} />
            <p>
              My busiest day was {long(now.busiest.date)}, with{" "}
              {now.busiest.count}. The longest run was {now.longestRun} days
              without a gap
              {now.longestQuiet
                ? `, and the longest quiet stretch ${now.longestQuiet.days} days, from ${dayMonth(now.longestQuiet.from)} to ${dayMonth(now.longestQuiet.to)}.`
                : "."}
            </p>
          </section>

          <section className="section" aria-labelledby="lately">
            <h2 id="lately" className="section-label">
              Lately
            </h2>
            <div className="now-lately">
              <Lately months={now.months} />
            </div>
          </section>
        </>
      ) : (
        <section className="section">
          <p className="faint">
            GitHub isn't answering right now, so the year and the log are hidden
            for a bit.
          </p>
        </section>
      )}

      <section className="section" aria-labelledby="sources">
        <h2 id="sources" className="section-label">
          Where this comes from
        </h2>
        <p>
          Every public repo I own except this site's, read every ten minutes: what I pushed, what I
          released and the days I didn't. Client work in private repos never
          shows up here.
        </p>
      </section>
    </>
  );
}
