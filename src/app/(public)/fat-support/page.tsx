import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Factory Acceptance Test (FAT) Support | MachineGate',
  description: 'Independent representation during your Factory Acceptance Test in China.',
};

export default function FatSupportPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-slate-900 mb-6">Factory Acceptance Test Support</h1>
        <div className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
          <p className="lead text-xl text-slate-600 mb-8 font-medium">
            A successful FAT is your final safeguard before shipment. If you cannot travel to China, our engineers will represent your interests, rigorously testing the equipment to your specifications.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">FAT Representation Services</h2>
          <ul className="space-y-3 text-slate-700 mb-8">
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Protocol execution according to buyer standards</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Live video conferencing during critical test phases</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Performance, safety, and interlock verification</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Detailed punch-list generation for required fixes</li>
          </ul>

          <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 mb-8">
            <h3 className="text-lg font-bold text-orange-900 mb-2">Crucial Milestone</h3>
            <p className="text-orange-800">
              Never authorize final payment without a passed FAT report. We provide the evidence you need to release funds safely.
            </p>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Schedule FAT Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
