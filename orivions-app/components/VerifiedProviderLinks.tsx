import Link from 'next/link';
import { listVerifiedProviders, providerPath } from '@/lib/providers';

// Server-rendered links to the public profile of each verified provider. The
// interactive list on category pages loads client-side, so crawlers and AI
// agents would otherwise find no internal link to /providers/<slug>.
export default async function VerifiedProviderLinks({
  category,
  label = 'Verified profiles on Orivions',
}: {
  /** Only providers of this category; omit to list every verified provider. */
  category?: string;
  label?: string;
}) {
  const providers = (await listVerifiedProviders()).filter((p) => !category || p.category === category);
  if (!providers.length) return null;
  return (
    <p className="mt-4 text-[15px] leading-relaxed text-gray">
      {label}:{' '}
      {providers.map((p, i) => (
        <span key={p.slug}>
          {i > 0 && ', '}
          <Link href={providerPath(p)} className="font-semibold text-blue-deep">
            {p.name}
          </Link>
          {category ? '' : ` (${p.category})`}
        </span>
      ))}
      .
    </p>
  );
}
