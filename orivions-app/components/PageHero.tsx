import type { ReactNode } from 'react';

// Shared dark header band for every top-level page: the same glow and grid
// as the homepage hero, so the site reads as one product.
export const HERO_GLOW = '';

export const HERO_GRID = '';

export const HERO_PRIMARY =
  'whitespace-nowrap rounded-lg bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-blue-light';

export const HERO_SECONDARY =
  'whitespace-nowrap rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-blue-light hover:text-blue-light';

// The glow and the grid are gone: a flat dark band reads as designed, not generated.
export function HeroBackdrop() {
  return null;
}

export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
  align = 'left',
  narrow = false,
  width,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  /** Align with a max-w-3xl content column below. */
  narrow?: boolean;
  /** Explicit max-width class, e.g. max-w-2xl, to match the content column below. */
  width?: string;
}) {
  const center = align === 'center';
  return (
    <section className={`relative overflow-hidden bg-ink pb-12 pt-12 text-white md:pb-16 md:pt-16 ${HERO_GLOW}`}>
      <HeroBackdrop />
      <div className={`relative mx-auto px-8 ${width ?? (narrow ? 'max-w-3xl' : 'max-w-5xl')} ${center ? 'text-center' : ''}`}>
        {eyebrow ? (
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-light">{eyebrow}</div>
        ) : null}
        <h1 className={`mt-4 max-w-3xl font-heading text-[36px] font-medium leading-[1.08] tracking-tight md:text-[48px] ${center ? 'mx-auto' : ''}`}>
          {title}
        </h1>
        {lede ? (
          <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-white/70 ${center ? 'mx-auto' : ''}`}>{lede}</p>
        ) : null}
        {children ? <div className={`mt-8 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>{children}</div> : null}
      </div>
    </section>
  );
}
