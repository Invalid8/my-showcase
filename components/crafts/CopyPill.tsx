"use client";

import { useRef, useState } from "react";

const COMMAND = "vscrybe transcribe --format srt voice-note.ogg";
const SLOW = 0.25;
const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const DURATION = 1200;
const LABEL_HOLD = 1400;
const CLASS_HOLD = 1100;
const GAP = 8;

const VERSIONS = [
  {
    note: "Commands only in monospace, the same colour as the sentence, and nothing to click. Anyone who isn't technical can't tell it's something you type.",
    quote:
      "we can tell … is a command cause we are technical, a layman might not get",
  },
  {
    note: "A dark chip with a $ for the command, light ones for its options, and a click copies it. A Copied label sits above the chip's centre for 1.4 s. It works, but it's a tooltip.",
    quote:
      "suble interaction for the click to copy at the center of that is copy check with copied text at the front slide up and fade outs",
  },
  {
    note: "A ✓ Copied pill rises out of the chip's centre, over it, and fades in 1 s. Nothing wrong yet; I wanted to see it come from behind.",
    quote: "i need to experiment with the copied toast coming form behind",
  },
  {
    note: "The pill starts hidden behind the chip and slides up out of it. It always comes out of the chip's middle, not where you clicked.",
    quote:
      "the toast being centeerd whee the cour is … align center to the cursor tip",
  },
  {
    note: "The pill starts where you clicked. Click again within a second and it doesn't restart: the old flight carries on, high and half faded, and jumps sideways.",
    quote:
      "there are times it hangs or starts from the base top of the copied stuff",
  },
  {
    note: "Every click cancels the last animation and starts a new one, so it always restarts. It still starts under the chip, at the pointer, and passes over what you clicked.",
    quote:
      "the toast should never start from under the copy … the pill and the clicked part should never meet",
  },
  {
    note: "Shipped. Centred on the pointer, 8 px above the line you clicked, drifting up as it fades. Every click restarts it, and it never touches the command.",
    quote: "this is far better now",
  },
];

const behind = (rise: number) => `translate(-50%, ${rise}%)`;
const above = (lift: number) =>
  `translate(-50%, calc(-100% - ${GAP + lift}px))`;

const FROM_POINTER = {
  rise: [
    { opacity: 1, transform: `${behind(-50)} scale(0.9)` },
    { opacity: 1, transform: `${behind(-165)} scale(1)`, offset: 0.3 },
    { opacity: 1, transform: behind(-165), offset: 0.72 },
    { opacity: 0, transform: behind(-190) },
  ],
  fade: [
    { opacity: 1, transform: behind(-165) },
    { opacity: 1, transform: behind(-165), offset: 0.7 },
    { opacity: 0, transform: behind(-165) },
  ],
};

const ABOVE_LINE = {
  rise: [
    { opacity: 0, transform: `${above(0)} scale(0.96)` },
    { opacity: 1, transform: `${above(4)} scale(1)`, offset: 0.2 },
    { opacity: 1, transform: above(6), offset: 0.75 },
    { opacity: 0, transform: above(12) },
  ],
  fade: [
    { opacity: 0, transform: above(4) },
    { opacity: 1, transform: above(4), offset: 0.15 },
    { opacity: 1, transform: above(4), offset: 0.75 },
    { opacity: 0, transform: above(4) },
  ],
};

const copyText = async (text: string, node: Node) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    if (document.execCommand("copy")) {
      selection?.removeAllRanges();
      return true;
    }
    return false;
  }
};

const stillMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

function Check() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
    </svg>
  );
}

export function CopyPill() {
  const [version, setVersion] = useState(7);
  const [slow, setSlow] = useState(false);
  const [label, setLabel] = useState("Copied");
  const [said, setSaid] = useState("");
  const pill = useRef<HTMLSpanElement>(null);
  const animation = useRef<Animation | null>(null);
  const timer = useRef(0);
  const rate = slow ? SLOW : 1;

  const reset = () => {
    animation.current?.cancel();
    animation.current = null;
    clearTimeout(timer.current);
  };

  const choose = (next: number) => {
    reset();
    setVersion(next);
  };

  const toggleSlow = () => {
    if (animation.current) animation.current.playbackRate = slow ? 1 : SLOW;
    setSlow(!slow);
  };

  const place = (
    button: HTMLElement,
    code: HTMLElement,
    event: React.MouseEvent,
  ) => {
    const fromPointer = event.detail > 0;
    const lines = [...code.getClientRects()];
    if (version === 7) {
      const line =
        (fromPointer &&
          lines.find(
            (r) => event.clientY >= r.top && event.clientY <= r.bottom,
          )) ||
        lines[0];
      button.style.setProperty(
        "--x",
        `${fromPointer ? event.clientX : line.left + line.width / 2}px`,
      );
      button.style.setProperty("--y", `${line.top}px`);
      return;
    }
    const box = lines[0];
    button.style.setProperty(
      "--x",
      `${fromPointer ? event.clientX : box.left + box.width / 2}px`,
    );
    button.style.setProperty(
      "--y",
      `${fromPointer ? event.clientY : box.top + box.height / 2}px`,
    );
  };

  const toggleClass = (button: HTMLElement) => {
    if (version === 2) {
      button.classList.add("is-copied");
      setTimeout(() => button.classList.remove("is-copied"), LABEL_HOLD / rate);
      return;
    }
    clearTimeout(timer.current);
    button.classList.remove("is-copied");
    requestAnimationFrame(() => button.classList.add("is-copied"));
    timer.current = window.setTimeout(
      () => button.classList.remove("is-copied"),
      CLASS_HOLD / rate,
    );
  };

  const animate = () => {
    if (!pill.current) return;
    const frames = version === 7 ? ABOVE_LINE : FROM_POINTER;
    animation.current?.cancel();
    animation.current = pill.current.animate(
      stillMotion() ? frames.fade : frames.rise,
      { duration: DURATION, easing: EASE },
    );
    animation.current.playbackRate = rate;
  };

  const copy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const code = button.querySelector("code");
    if (!code) return;
    if (version >= 5) place(button, code, event);
    const ok = await copyText(COMMAND, code);
    const text = ok ? "Copied" : "Press Ctrl+C";
    setLabel(text);
    setSaid(text);
    if (version >= 6) animate();
    else toggleClass(button);
  };

  return (
    <div
      className="pill-demo"
      data-version={version}
      style={{ "--rate": rate } as React.CSSProperties}
    >
      <div className="pill-controls">
        <fieldset className="switcher-tabs">
          <legend className="sr-only">Version</legend>
          {VERSIONS.map((_, index) => {
            const n = index + 1;
            return (
              <button
                key={n}
                type="button"
                className={n === version ? "on" : undefined}
                aria-pressed={n === version}
                aria-label={`Version ${n}`}
                onClick={() => choose(n)}
              >
                {n}
              </button>
            );
          })}
        </fieldset>
        <button
          type="button"
          className="loop-speed"
          onClick={toggleSlow}
          aria-pressed={slow}
          aria-label="Slow motion"
        >
          <span className={slow ? undefined : "on"}>1×</span>
          <span className={slow ? "on" : undefined}>{SLOW}×</span>
        </button>
      </div>
      <p className="pill-stage">
        {version === 1 ? (
          <code>{COMMAND}</code>
        ) : (
          <button
            key={version}
            type="button"
            className="pill-cmd"
            title="Copy command"
            onClick={copy}
          >
            <code>{COMMAND}</code>
            <span ref={pill} className="pill-copied" aria-hidden="true">
              {version >= 3 && <Check />}
              {label}
            </span>
          </button>
        )}{" "}
        writes subtitles instead of plain text. Use <code>vtt</code> for WebVTT,
        or <code>json</code> for the language, duration and timed segments.
      </p>
      <div className="pill-notes">
        {VERSIONS.map(({ note, quote }, index) => (
          <div
            key={quote}
            className="pill-note"
            data-on={index + 1 === version || undefined}
            aria-hidden={index + 1 !== version}
          >
            <p>
              <span className="mono-meta">Version {index + 1}</span>
              {note}
            </p>
            <p className="pill-quote">“{quote}”</p>
          </div>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">
        {said}
      </span>
    </div>
  );
}
