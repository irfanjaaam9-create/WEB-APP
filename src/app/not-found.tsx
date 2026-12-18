import type { Metadata } from 'next';
import NotFoundContent from '@/components/site/NotFoundContent';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

/** Unmatched URLs outside the public layout (for example /a/b/c). */
export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <NotFoundContent />
    </main>
  );
}
