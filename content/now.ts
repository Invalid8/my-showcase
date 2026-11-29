export const githubLogin = "Invalid8";

export const hiddenRepos = new Set([githubLogin, "my-showcase"]);

export const projects: Record<string, { name: string; icon: string }> = {
  "cosmic-recorder": { name: "Cosmic Recorder", icon: "/icons/recorder.png" },
  vscrybe: { name: "VScrybe", icon: "/icons/vscrybe.png" },
  "better-content": {
    name: "better-content",
    icon: "/icons/better-content.png",
  },
  airsofte: { name: "Airsofte", icon: "/icons/airsofte.png" },
};

export const away: {
  date: string;
  title: string;
  photos: { src: string; alt: string }[];
}[] = [
  {
    date: "2026-11-29",
    title: "Went hiking up a rock hill",
    photos: [
      {
        src: "/now/hike-2026-11-29/1.jpg",
        alt: "Green valley and far hills from the trail",
      },
      {
        src: "/now/hike-2026-11-29/2.jpg",
        alt: "A big boulder with a peak in the distance",
      },
      {
        src: "/now/hike-2026-11-29/3.jpg",
        alt: "The group in silhouette on the summit, under the sun",
      },
      {
        src: "/now/hike-2026-11-29/4.jpg",
        alt: "The sun through cloud over the dark ridge",
      },
      {
        src: "/now/hike-2026-11-29/5.jpg",
        alt: "Trees in silhouette under a break in the clouds",
      },
      {
        src: "/now/hike-2026-11-29/6.jpg",
        alt: "Dry gold grass on the bare rock at the top",
      },
    ],
  },
];
