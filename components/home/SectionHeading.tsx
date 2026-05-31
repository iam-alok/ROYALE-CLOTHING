import Link from 'next/link';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  href,
  hrefLabel = 'View all',
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-10 flex flex-col gap-3 ${
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'max-w-2xl' : ''}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent/80">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-xl text-sm text-white/55 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
        >
          {hrefLabel}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
