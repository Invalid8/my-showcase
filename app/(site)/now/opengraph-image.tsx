import { ImageResponse } from "next/og";
import { getNow } from "@/lib/now";
import { OgCard, og, ogFonts, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Now";
export const revalidate = 600;

const WIDTH = 1040;
const GAP = 4;
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

const FILLS = [
  "#1c1c1c",
  "rgba(37, 99, 235, 0.3)",
  "rgba(37, 99, 235, 0.5)",
  "rgba(37, 99, 235, 0.75)",
  "#2563eb",
];

const level = (count: number) =>
  count === 0 ? 0 : count < 4 ? 1 : count < 10 ? 2 : count < 25 ? 3 : 4;

export default async function Image() {
  const now = await getNow();
  const cell = now
    ? (WIDTH - GAP * (now.weeks.length - 1)) / now.weeks.length
    : 0;

  return new ImageResponse(
    <OgCard
      label={
        now
          ? `${now.total.toLocaleString("en-GB")} contributions this year`
          : "Kept up to date"
      }
      title="Now"
      line="What I'm doing, kept up to date by itself."
      band={
        now && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                display: "flex",
                position: "relative",
                height: 18,
                fontFamily: "Mono",
                fontSize: 15,
                letterSpacing: 1.5,
                color: og.faint,
              }}
            >
              {now.weeks.map((week, index) => {
                const month = week[0].date.slice(5, 7);
                if (
                  index === 0 ||
                  month === now.weeks[index - 1][0].date.slice(5, 7)
                )
                  return null;
                return (
                  <span
                    key={week[0].date}
                    style={{ position: "absolute", left: index * (cell + GAP) }}
                  >
                    {MONTHS[Number(month) - 1].toUpperCase()}
                  </span>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: GAP }}>
              {now.weeks.map((week) => (
                <div
                  key={week[0].date}
                  style={{ display: "flex", flexDirection: "column", gap: GAP }}
                >
                  {week.map((day) => (
                    <div
                      key={day.date}
                      style={{
                        width: cell,
                        height: cell,
                        borderRadius: 3,
                        background: FILLS[level(day.count)],
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )
      }
    />,
    { ...size, fonts: await ogFonts() },
  );
}
