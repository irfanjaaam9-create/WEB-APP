import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Factory Verification | MachineGate',
  description: 'On-site factory audits and verification in China.',
};

export default function FactoryVerificationPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-slate-900 mb-6">Factory Verification</h1>
        <div className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
          <p className="lead text-xl text-slate-600 mb-8 font-medium">
            Don't rely solely on photos or sales pitches. Our on-site Factory Verification ensures the facility actually exists and has the capabilities to produce your machinery to standard.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Verification Steps</h2>
          <ul className="space-y-3 text-slate-700 mb-8">
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Physical site visit and infrastructure inspection</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Production line and equipment assessment</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Quality Control (QC) systems audit</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Worker competency and management review</li>
          </ul>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Book a Factory Audit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
