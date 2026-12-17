export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand">{eyebrow}</p>}
      <h2>{title}</h2>
      {subtitle && <p className="mt-3 text-base text-ink-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}
