import { ImageResponse } from "next/og";
import { getNow } from "@/lib/now";
import { OgCard, ogFonts, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Now";
export const revalidate = 600;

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

  return new ImageResponse(
    <OgCard
      label={
        now
          ? `${now.total.toLocaleString("en-GB")} contributions this year`
          : "Kept up to date"
      }
      title="Now"
      line="What I'm doing, kept up to date by itself."
      accent={
        now ? (
          <div style={{ display: "flex", gap: 4 }}>
            {now.weeks.map((week) => (
              <div
                key={week[0].date}
                style={{ display: "flex", flexDirection: "column", gap: 4 }}
              >
                {week.map((day) => (
                  <div
                    key={day.date}
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      background: FILLS[level(day.count)],
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        ) : null
      }
    />,
    { ...size, fonts: await ogFonts() },
  );
}
