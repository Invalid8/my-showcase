export function Figure({
  n,
  caption,
  wide,
  children,
}: {
  n: number;
  caption: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className={wide ? "figure bleed" : "figure"}>
      {children}
      <figcaption>
        <span className="mono-meta">Fig. {n}</span>
        {caption}
      </figcaption>
    </figure>
  );
}
