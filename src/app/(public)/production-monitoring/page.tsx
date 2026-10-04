import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Production Monitoring | MachineGate',
  description: 'Monitor machinery manufacturing progress in China.',
};

export default function ProductionMonitoringPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-slate-900 mb-6">Production Monitoring</h1>
        <div className="prose prose-lg prose-slate max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
          <p className="lead text-xl text-slate-600 mb-8 font-medium">
            Keep your project on schedule. Our Production Monitoring service provides continuous oversight throughout the manufacturing process, catching defects and delays early.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Our Monitoring Approach</h2>
          <ul className="space-y-3 text-slate-700 mb-8">
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Regular production status updates and photos</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Component timeline tracking against schedule</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Early identification of manufacturing defects</li>
            <li className="flex gap-3"><span className="text-primary font-bold">•</span> Communication bridge between buyer and factory engineers</li>
          </ul>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Start Monitoring
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
