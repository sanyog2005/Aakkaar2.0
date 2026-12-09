type PageHeaderProps = {
  eyebrow: string;
  lines: readonly string[];
  lede?: string;
};

export function PageHeader({ eyebrow, lines, lede }: PageHeaderProps) {
  return (
    <header className="frame pb-12 pt-10 md:pb-16 md:pt-14">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 font-serif text-[clamp(3.1rem,7vw,6.6rem)] leading-[0.92] tracking-[-0.03em]">
        {lines.map((line) => (
          <span key={line} className="block overflow-hidden">
            <span className="block" data-reveal="line">
              {line}
            </span>
          </span>
        ))}
      </h1>
      {lede ? <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{lede}</p> : null}
    </header>
  );
}
