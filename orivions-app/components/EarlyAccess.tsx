// Shared pieces for the early-access phase (see lib/directory.ts).

export function EarlyAccessBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-block text-xs font-semibold uppercase tracking-wider text-gray-soft ${className}`}>
      Early access
    </span>
  );
}
