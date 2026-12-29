'use client';

import Link from 'next/link';

// Shown when a page fails while rendering. The root layout (footer, tracking) stays in place.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto max-w-2xl px-8 py-24">
      <div className="text-xs font-semibold uppercase tracking-wider text-blue-deep">Something went wrong</div>
      <h1 className="mt-4 font-heading text-4xl font-medium leading-tight tracking-tight">This page could not load.</h1>
      <p className="mt-4 text-lg leading-relaxed text-gray">
        It is on our side, not yours. Try again, and if it keeps failing, write to us and tell us which page it was.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={reset}
          className="rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-deep"
        >
          Try again
        </button>
        <Link href="/" className="rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:border-blue-deep">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
