'use client';

import { useSearchParams } from 'next/navigation';
import ConciergeForm from '@/components/ConciergeForm';

// The audit tools link to the quotes page with ?need=<their result>, so the visitor does not
// retype what the tool already knows. Without the parameter this is the plain form.
export default function PrefilledConciergeForm(props: Omit<React.ComponentProps<typeof ConciergeForm>, 'need' | 'category'>) {
  const need = (useSearchParams().get('need') ?? '').slice(0, 1000);
  return <ConciergeForm {...props} key={need} need={need} category={need ? 'Security audit' : undefined} />;
}
