"use client";

import { useRef, useState } from "react";

const COMMAND = "vscrybe transcribe --format srt voice-note.ogg";
const SLOW = 0.25;
const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const DURATION = 1200;
const LABEL_HOLD = 1400;
const CLASS_HOLD = 1100;
const GAP = 8;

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

export function CopyPill({
  version,
  slowable = false,
  hero = false,
}: {
  version: number;
  slowable?: boolean;
  hero?: boolean;
}) {
  const [slow, setSlow] = useState(false);
  const [label, setLabel] = useState("Copied");
  const [said, setSaid] = useState("");
  const pill = useRef<HTMLSpanElement>(null);
  const animation = useRef<Animation | null>(null);
  const timer = useRef(0);
  const rate = slow ? SLOW : 1;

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
      className={hero ? "pill-demo hero" : "pill-demo"}
      data-version={version}
      style={{ "--rate": rate } as React.CSSProperties}
    >
      <p className="pill-stage">
        {version === 1 ? (
          <code>{COMMAND}</code>
        ) : (
          <button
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
        )}
        {!hero && (
          <>
            {" "}
            writes subtitles instead of plain text. Use <code>vtt</code> for
            WebVTT, or <code>json</code> for the language, duration and timed
            segments.
          </>
        )}
      </p>
      {slowable && (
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
      )}
      <span className="sr-only" aria-live="polite">
        {said}
      </span>
    </div>
  );
}
