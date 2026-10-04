import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Machinery Risk Review | MachineGate',
  description: 'Identify potential risks before you buy machinery from China.',
};

export default function MachineryRiskReviewPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-slate-900 mb-6">Machinery Risk Review</h1>
        <div className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
          <p className="lead text-xl text-slate-600 mb-8 font-medium">
            Before placing a deposit for industrial machinery in China, it's critical to assess the potential risks. Our Machinery Risk Review provides an objective evaluation of the supplier and the proposed equipment.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">What We Cover</h2>
          <ul className="space-y-3 text-slate-700 mb-8">
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Supplier background and financial health check</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Specification analysis and component verification</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Certification authenticity (CE, ISO, etc.)</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Export track record assessment</li>
          </ul>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Why It Matters</h3>
            <p className="text-slate-600">
              Identifying issues early prevents costly mistakes. We act as your independent eyes and ears, ensuring the claims made by the supplier match reality.
            </p>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Request a Review
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
