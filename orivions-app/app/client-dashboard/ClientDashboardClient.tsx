'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { HERO_GLOW } from '@/components/PageHero';
import { supabase } from '@/lib/supabase';

// No message history here on purpose: it was matched by email address only, and signup does not
// confirm the address (supabase/migrations/24_drop_client_lead_view.sql).
export default function ClientDashboardClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.push('/login');
        return;
      }
      setLoading(false);
    }
    load();
  }, [router]);

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-gray-soft">Loading…</div>;
  }

  return (
    <div className="min-h-screen bg-bg-soft">
      <header className={`relative overflow-hidden bg-ink text-white ${HERO_GLOW}`}>
        <nav className="relative mx-auto flex max-w-4xl items-center justify-between px-8 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo size={24} />
            <span className="font-heading text-xl font-medium">Orivions</span>
            <span className="ml-1 border-l border-white/25 pl-2.5 text-xs text-white/60">Client Dashboard</span>
          </Link>
          <div className="flex items-center gap-5 text-sm">
            <Link href="/smart-match" className="text-white/70 hover:text-white">
              Find providers
            </Link>
            <Link href="/login" className="text-white/70 hover:text-white">
              Log out
            </Link>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl px-8 py-10">
        <div className="rounded-2xl border border-line bg-white p-10 text-center">
          <h1 className="font-heading text-2xl font-semibold">Find providers for your project</h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray">
            Providers reply to your messages by email. Message history is not shown here for now.
          </p>
          <Link href="/smart-match" className="mt-5 inline-block rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white">
            Get a shortlist
          </Link>
        </div>
      </div>
    </div>
  );
}
