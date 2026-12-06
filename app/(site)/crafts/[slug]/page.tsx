import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DesertBand } from "@/components/ascii/DesertBand";
import { MottoDemo } from "@/components/ascii/MottoDemo";
import { RopeDemo } from "@/components/ascii/RopeDemo";
import { SpinningTurntable } from "@/components/ascii/SpinningTurntable";
import { ZoomImage } from "@/components/blocks/ZoomImage";
import { CopyPill } from "@/components/crafts/CopyPill";
import { Counter } from "@/components/crafts/Counter";
import { PinSlip } from "@/components/crafts/PinSlip";
import MusicPlayer from "@/components/shared/MusicPlayer";
import { getPlaylist } from "@/components/shared/MusicPlayer/playlist";
import { Adjacent } from "@/components/site/Adjacent";
import { HeartBurst } from "@/components/site/HeartBurst";
import { PageHead } from "@/components/site/PageHead";
import { mottos } from "@/content/home";
import { craftNumber, crafts, renderCraft } from "@/lib/crafts";
import { createPageMetadata } from "@/lib/seo";
import { PLAYLIST_ID, playlist } from "@/utils/constants";

const drawerStates = [
  {
    src: "/crafts/drawer/bb-sheet-open.png",
    caption: "01 waiting for an address",
  },
  { src: "/crafts/drawer/bb-sheet-checking.png", caption: "02 checking" },
  { src: "/crafts/drawer/bb-sheet-failed.png", caption: "03 nothing answered" },
  {
    src: "/crafts/drawer/bb-sheet-above-keyboard.png",
    caption: "04 rides the keyboard",
  },
];

export const revalidate = 900;

export function generateStaticParams() {
  return crafts.map((craft) => ({ slug: craft.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/crafts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const craft = crafts.find((entry) => entry.slug === slug);
  if (!craft) return {};
  return createPageMetadata({
    title: craft.title,
    description: craft.blurb,
    path: `/crafts/${slug}`,
    image: null,
  });
}

export default async function CraftPage({
  params,
}: PageProps<"/crafts/[slug]">) {
  const { slug } = await params;
  const index = crafts.findIndex((craft) => craft.slug === slug);
  const craft = crafts[index];
  if (!craft) notFound();
  const previous = crafts[index - 1];
  const next = crafts[index + 1];
  const demos: Record<string, ReactNode> = {
    "record-player": slug === "record-player" && (
      <MusicPlayer
        source={await getPlaylist(PLAYLIST_ID, playlist)}
        showIntro={false}
      />
    ),
    desert: <DesertBand />,
    rope: <RopeDemo />,
    turntable: <SpinningTurntable />,
    motto: <MottoDemo lines={mottos} />,
    counter: <Counter />,
    "pin-slip": <PinSlip />,
    "copy-pill": <CopyPill version={7} hero />,
    ...Object.fromEntries(
      [1, 2, 3, 4, 5, 6, 7].map((version) => [
        `copy-pill-${version}`,
        <CopyPill key={version} version={version} slowable={version >= 4} />,
      ]),
    ),
    drawer: (
      <div className="states">
        {drawerStates.map((state) => (
          <figure key={state.src}>
            <ZoomImage
              src={state.src}
              alt={`Baseband address drawer: ${state.caption.slice(3)}`}
              width={540}
              height={1170}
            />
            <figcaption>{state.caption}</figcaption>
          </figure>
        ))}
      </div>
    ),
    heart: (
      <div className="heart-demo">
        <span>
          Built with <HeartBurst />
        </span>
      </div>
    ),
  };

  return (
    <article>
      <PageHead
        back={{ href: "/crafts", label: "Crafts" }}
        title={craft.title}
        subtitle={`Craft ${craftNumber(craft)} · ${[craft.tags[0], ...craft.tags.slice(1).map((tag) => tag.toLowerCase())].join(", ")}`}
        line={craft.line}
      >
        <p className="lede">{craft.intro}</p>
      </PageHead>
      {await renderCraft(craft, demos)}
      <Adjacent
        label="More crafts"
        previous={
          previous && {
            href: `/crafts/${previous.slug}`,
            title: previous.title,
          }
        }
        next={next && { href: `/crafts/${next.slug}`, title: next.title }}
      />
    </article>
  );
}
