import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Loading Supervision | MachineGate',
  description: 'Container loading supervision for machinery in China.',
};

export default function LoadingSupervisionPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-slate-900 mb-6">Loading Supervision</h1>
        <div className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
          <p className="lead text-xl text-slate-600 mb-8 font-medium">
            Improper packing can ruin expensive machinery during transit. Our Loading Supervision ensures your equipment is securely packed, braced, and loaded before the container is sealed.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">What We Supervise</h2>
          <ul className="space-y-3 text-slate-700 mb-8">
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Anti-rust packaging and moisture protection checks</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Container condition (cleanliness, leaks, damage)</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Securing, lashing, and blocking to prevent transit movement</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Final quantity verification against the packing list</li>
          </ul>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Book Loading Supervision
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
