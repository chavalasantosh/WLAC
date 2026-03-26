interface PageHeaderProps {
  tag?: string;
  tagColor?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  orbColor1?: string;
  orbColor2?: string;
  children?: React.ReactNode;
}

export default function PageHeader({
  tag,
  tagColor = '#3b82f6',
  title,
  titleHighlight,
  description,
  orbColor1 = '#3b82f6',
  orbColor2 = '#a78bfa',
  children,
}: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 anim-fade-up">
      <div className="hero-orb -top-16 -right-16 h-64 w-64" style={{ background: orbColor1 }} />
      <div className="hero-orb -bottom-8 left-10 h-40 w-40" style={{ background: orbColor2 }} />

      <div className="relative z-10">
        {tag && (
          <p className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: tagColor }}>
            {tag}
          </p>
        )}
        <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
          {title}{' '}
          {titleHighlight && <span className="gradient-text">{titleHighlight}</span>}
        </h1>
        {description && (
          <p className="mt-2 max-w-xl text-sm text-zinc-500">{description}</p>
        )}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
