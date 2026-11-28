import type { Contact, ToolGroup, WorkEntry } from "./types";

export const person = {
  name: "Daniel Fadamitan",
  role: "Frontend engineer",
  email: "daniel@dalgoridim.com",
};

export const mottos = [
  "Mostly tools I wanted to exist.",
  "When something annoys me enough, it becomes a tool.",
  "Nothing leaves your device.",
  "Interfaces that stay out of the way.",
  "The details nobody files a ticket for.",
  "One less dependency is a feature.",
  "Made on Linux, for everyone.",
  "Built with love and too many acoustic covers.",
  "Clear constraints, calm interfaces.",
  "Oya, let's build something.",
];

export const intro =
  "I build interfaces for the web, for phones and for the Linux desktop, and once, for a router. When something annoys me enough, it becomes a tool. Open to frontend and product engineering roles.";

export const toolGroups: ToolGroup[] = [
  {
    label: "Made",
    tools: [
      {
        name: "VScrybe",
        href: "https://vscrybe.dalgoridim.com",
        icon: "/icons/vscrybe.png",
      },
      {
        name: "Baseband",
        href: "https://baseband.dalgoridim.com",
        icon: "/icons/baseband.png",
      },
      {
        name: "Cosmic Recorder",
        href: "https://github.com/Invalid8/cosmic-recorder",
        icon: "/icons/recorder.png",
      },
      {
        name: "better-content",
        href: "https://github.com/Invalid8/better-content",
        icon: "/icons/better-content.png",
      },
      { name: "goto", href: "https://github.com/Invalid8/goto" },
    ],
  },
  {
    label: "Building",
    tools: [
      { name: "Cosmic Editor", icon: "/icons/cosmic.png" },
      { name: "Cheerkit", href: "https://github.com/Invalid8/cheerkit" },
    ],
  },
  {
    label: "With teams",
    tools: [
      { name: "Fillyr", href: "https://fillyr.app", icon: "/icons/fillyr.png" },
      {
        name: "Waysdrop",
        href: "https://waysdrop.com",
        icon: "/icons/waysdrop.png",
      },
      { name: "CBI Digital", href: "https://cbinews.tv" },
    ],
  },
  {
    label: "For fun",
    tools: [
      {
        name: "Airsofte",
        href: "https://airsofte.vercel.app",
        icon: "/icons/airsofte.png",
      },
    ],
  },
];

export const work: WorkEntry[] = [
  {
    slug: "vscrybe",
    name: "VScrybe",
    icon: "/icons/vscrybe.png",
    description:
      "Voice notes to text on your own computer, in searchable sessions with clickable timestamps. Whisper runs locally, nothing is uploaded, and it's free.",
    origin: "mine",
    story:
      "Half my conversations arrive as WhatsApp voice notes, and I didn't want anyone's voice on a server. I designed it, wrote the Rust engine, the command line and the site, and shipped it for Linux, macOS and Windows.",
    meta: "2026 · design and engineering · Tauri, Rust, Whisper",
  },
  {
    slug: "baseband",
    name: "Baseband",
    icon: "/icons/baseband.png",
    description:
      "Your router, managed from your phone: live speed, data left, connected devices, reboot and USSD, talking straight to the hardware with no account or server.",
    origin: "mine",
    story:
      "I built the first version in April for my own MiFi. In September I audited all 21 screens against the real router and rebuilt everything: the mark, the type, a design system and the motion.",
    meta: "2026 · design and engineering · Expo, React Native",
  },
  {
    slug: "fillyr",
    name: "Fillyr",
    icon: "/icons/fillyr.png",
    description:
      "Turn any flyer into a fillable link. Map its fields once, and everyone who fills it downloads their own copy with their name and photo.",
    origin: "mine",
    story:
      "It started with a ₦500 fee a friend and I didn't want to pay. I built it in four days and kept going once churches and weekend events picked it up: bulk fill from a CSV, and text that fits its box.",
    meta: "2026 · design and engineering · Next.js, Konva",
  },
  {
    slug: "cosmic-recorder",
    name: "Cosmic Recorder",
    icon: "/icons/recorder.png",
    description:
      "A screen recorder for the COSMIC desktop: a floating dock above every workspace, full screen or a region you drag out, microphone and system audio mixed, straight to MP4.",
    origin: "mine",
    story:
      "A screen recorder for the COSMIC desktop with one executable and no service. Stopping works the same from a shortcut, a terminal, the panel applet and the tray, and it never films itself.",
    meta: "Jul – Nov 2026 · design and engineering · Rust, iced, GStreamer",
    href: "https://github.com/Invalid8/cosmic-recorder",
  },
  {
    slug: "waysdrop",
    name: "Waysdrop",
    icon: "/icons/waysdrop.png",
    description:
      "On-demand delivery for people, stores and couriers. I built its web side: the customer app, the admin, agent and support dashboards, and the chat widget.",
    origin: "client",
    story:
      "I owned the web frontend: the customer app, the admin, agent and support dashboards, and a chat widget packaged so every app could share it. Most screens come from a few components I wrote once.",
    meta: "May 2025 – Jun 2026 · frontend · Next.js, TanStack, Socket.IO",
  },
];

export const now = [
  "These days I'm shipping VScrybe and Cosmic Editor, and turning better-content into the CMS I'd actually reach for.",
  "I care about the details nobody files a ticket for: a count-up that doesn't jitter, a label that rolls instead of blinking, a receipt that looks like a printer really made it.",
  "Most of it gets written on Pop!_OS with Hozier, Laufey, Daniel Caesar, far too many acoustic covers and a bit of Fatai Rolling Dollar on repeat.",
];

export const contacts: Contact[] = [
  { label: "GitHub", href: "https://github.com/Invalid8" },
  { label: "X", href: "https://x.com/dalgoridim" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/daniel-fadamitan/" },
  { label: "Résumé", href: "/resume" },
];

export const bookingUrl = "https://cal.com/dalgoridim/30min";
