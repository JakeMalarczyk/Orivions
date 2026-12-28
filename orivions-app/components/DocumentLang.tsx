'use client';

import { useEffect } from 'react';

// The root layout is shared, so every page is served with <html lang="en">.
// A page written in another language sets the document language here after load,
// for screen readers, translation prompts and crawlers that render JavaScript.
export default function DocumentLang({ lang }: { lang: string }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);
  return null;
}
