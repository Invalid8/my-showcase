"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Day } from "@/lib/now";

const WEEKDAYS = [
  [1, "Mon"],
  [3, "Wed"],
  [5, "Fri"],
] as const;

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

const level = (count: number) =>
  count === 0 ? 0 : count < 4 ? 1 : count < 10 ? 2 : count < 25 ? 3 : 4;

const long = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

function monthStarts(weeks: Day[][]) {
  const starts: { week: number; label: string }[] = [];
  weeks.forEach((week, index) => {
    const month = week[0].date.slice(0, 7);
    if (index > 0 && month !== weeks[index - 1][0].date.slice(0, 7)) {
      starts.push({
        week: index,
        label: MONTHS[Number(month.slice(5, 7)) - 1],
      });
    }
  });
  return starts;
}

export function ContributionGraph({ weeks }: { weeks: Day[][] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{
    day: Day;
    x: number;
    y: number;
    align: "start" | "center" | "end";
  } | null>(null);
  const today = weeks.at(-1)?.at(-1)?.date;

  useLayoutEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  return (
    <div className="graph">
      <div className="graph-weekdays" aria-hidden="true">
        {WEEKDAYS.map(([row, label]) => (
          <span key={label} style={{ gridRow: row + 1 }}>
            {label}
          </span>
        ))}
      </div>
      <div className="graph-scroll" ref={scroller}>
        <div className="graph-months" aria-hidden="true">
          {monthStarts(weeks).map((month) => (
            <span key={month.week} style={{ gridColumn: month.week + 1 }}>
              {month.label}
            </span>
          ))}
        </div>
        <div
          className="graph-grid"
          role="img"
          aria-label={`${weeks.flat().filter((day) => day.count > 0).length} active days in the last year`}
          onPointerMove={(event) => {
            const cell = event.target as HTMLElement;
            const { w, d } = cell.dataset;
            const graph = cell.closest(".graph");
            if (w === undefined || d === undefined || !graph) return;
            const box = graph.getBoundingClientRect();
            const rect = cell.getBoundingClientRect();
            const x = rect.left + rect.width / 2 - box.left;
            setHover({
              day: weeks[+w][+d],
              x,
              y: rect.top - box.top,
              align: x < 110 ? "start" : x > box.width - 110 ? "end" : "center",
            });
          }}
          onPointerLeave={() => setHover(null)}
        >
          {weeks.map((week, w) =>
            week.map((day, d) => (
              <span
                key={day.date}
                className="graph-cell"
                data-level={level(day.count)}
                data-today={day.date === today || undefined}
                data-w={w}
                data-d={d}
                style={{ gridColumn: w + 1, gridRow: d + 1 }}
              />
            )),
          )}
        </div>
      </div>
      {hover && (
        <div
          className="graph-tip"
          data-align={hover.align}
          style={{ left: hover.x, top: hover.y }}
        >
          {long(hover.day.date)} ·{" "}
          {hover.day.count === 1
            ? "1 contribution"
            : `${hover.day.count} contributions`}
        </div>
      )}
    </div>
  );
}
