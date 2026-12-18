'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Mail, FileText, X } from 'lucide-react';

export default function FloatingContact({ whatsapp, email }: { whatsapp: string; email: string }) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  // Stay out of the way of the hero slider controls until the visitor scrolls.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${visible || open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <div className={`flex flex-col items-end gap-2 transition-all duration-300 ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-[#1faa53] px-4 py-3 text-sm font-semibold text-white shadow-lg">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        )}
        <a href={`mailto:${email}`} className="flex items-center gap-3 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-lg">
          <Mail className="h-4 w-4" /> Email us
        </a>
        <Link href="/contact" className="flex items-center gap-3 bg-signal px-4 py-3 text-sm font-semibold text-ink shadow-lg">
          <FileText className="h-4 w-4" /> Send requirements
        </Link>
      </div>
      <button
        onClick={() => setOpen(!open)}
        className="flex h-14 items-center gap-3 bg-ink px-5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(14,42,69,0.35)] transition hover:bg-ink-2"
        aria-expanded={open}
        aria-label={open ? 'Close contact options' : 'Talk to us'}
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5 text-signal" />}
        <span className="hidden sm:inline">{open ? 'Close' : 'Talk to us'}</span>
      </button>
    </div>
  );
}
