import Image from "next/image";
import { ZoomImage } from "@/components/blocks/ZoomImage";
import { Compass, GitHub } from "@/components/Icons";
import type { Entry, Now, Project } from "@/lib/now";
import { Ago } from "./Ago";
import { ContributionGraph } from "./ContributionGraph";

const LIVE_FOR = 6 * 3_600_000;

const meta = (...parts: (string | false)[]) =>
  parts
    .filter(Boolean)
    .map((part) => (part as string).replaceAll(" ", "\u00a0"))
    .join(" · ");

const short = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

const dayMonth = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

export function NowStatus({ at, prefix }: { at: string; prefix: string }) {
  const live = Date.now() - Date.parse(at) < LIVE_FOR;
  return (
    <span className="now-status mono-meta">
      <span
        className="now-dot"
        data-live={live || undefined}
        aria-hidden="true"
      />
      {prefix} <Ago iso={at} />
    </span>
  );
}

function ProjectIcon({ project }: { project: Project }) {
  return project.icon ? (
    <Image
      className="chip-icon"
      src={project.icon}
      alt=""
      width={18}
      height={18}
    />
  ) : (
    <span className="chip-icon chip-icon-repo" aria-hidden="true">
      <GitHub className="size-3" />
    </span>
  );
}

export function Latest({ latest }: { latest: NonNullable<Now["latest"]> }) {
  return (
    <div className="now-item">
      <ProjectIcon project={latest.project} />
      <div>
        <p className="now-item-title">{latest.title}</p>
        <p className="mono-meta">{latest.project.name}</p>
      </div>
    </div>
  );
}

export function YearGraph({ now }: { now: Now }) {
  return (
    <div className="now-year">
      <ContributionGraph weeks={now.weeks} />
      <div className="graph-legend mono-meta">
        <span>
          {now.total.toLocaleString("en-GB")} contributions · {now.activeDays}{" "}
          active days
        </span>
        <span className="graph-scale" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((step) => (
            <span key={step} className="graph-cell" data-level={step} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}

function EntryRow({ entry }: { entry: Entry }) {
  if (entry.kind === "quiet") {
    return (
      <div className="now-item quiet">
        <span className="now-gap" aria-hidden="true" />
        <div>
          <p className="now-item-title">{entry.days} quiet days</p>
          <p className="mono-meta">
            {meta(
              "Nothing pushed",
              `${dayMonth(entry.from)} – ${dayMonth(entry.date)}`,
            )}
          </p>
        </div>
      </div>
    );
  }
  if (entry.kind === "away") {
    return (
      <div className="now-item">
        <span className="chip-icon chip-icon-repo" aria-hidden="true">
          <Compass className="size-3" />
        </span>
        <div>
          <p className="now-item-title">{entry.title}</p>
          <p className="mono-meta">
            {meta("Away from the keyboard", short(entry.date))}
          </p>
          <div className="now-photos">
            {entry.photos.map((photo) => (
              <ZoomImage
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={960}
                height={1280}
                sizes="150px"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="now-item">
      <ProjectIcon project={entry.project} />
      <div>
        <p className="now-item-title">{entry.title}</p>
        <p className="mono-meta">
          {entry.kind === "released"
            ? meta("Released", short(entry.date))
            : meta(
                "Pushed",
                entry.project.name,
                short(entry.date),
                entry.commits > 1 && `${entry.commits} commits`,
              )}
        </p>
      </div>
    </div>
  );
}

export function Lately({ months }: { months: Now["months"] }) {
  return months.map((month) => (
    <div key={month.label} className="now-month">
      <h3 className="now-month-label mono-meta">{month.label}</h3>
      {month.entries.map((entry) => (
        <EntryRow
          key={`${entry.kind}-${entry.date}-${"project" in entry ? entry.project.repo : ""}-${entry.kind === "released" ? entry.title : ""}`}
          entry={entry}
        />
      ))}
    </div>
  ));
}
