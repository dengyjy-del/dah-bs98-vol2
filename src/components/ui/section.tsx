export function Section({
  id,
  kicker,
  title,
  subtitle,
  children,
}: {
  id?: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-6">
        {kicker ? <div className="text-xs uppercase tracking-widest text-ink/55">{kicker}</div> : null}
        <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? <p className="mt-3 max-w-3xl text-ink/70">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
