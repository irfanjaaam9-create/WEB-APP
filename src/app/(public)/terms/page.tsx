import React from 'react';
import { getPolicyPageBySlug } from '@/lib/policy-pages';
import PolicyView from '@/components/site/PolicyView';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Terms & Conditions', description: 'Terms for MachineGate machinery sourcing, inspection and export coordination services.', path: '/terms' });

export const revalidate = 300;

const fallbackTerms = `
  <h2>1. Scope of Service</h2>
  <p>We provide supplier research, quotation comparison, English-Mandarin communication, sample coordination, and operational support for industrial sourcing projects.</p>
  <h2>2. Service Fees and Third-Party Costs</h2>
  <p>Our service fees cover research, coordination, and communication work. They do not include product manufacturing costs, shipping, customs, testing, or supplier-side charges.</p>
  <h2>3. Direct Supplier Payments</h2>
  <p>Production payments are made directly between the buyer and the supplier unless otherwise agreed in writing.</p>
  <h2>4. Commercial Responsibility</h2>
  <p>Factory suitability, technical specifications, and production outcomes remain subject to the direct supplier agreement and the buyer's final approval.</p>
`;

export default async function TermsPage() {
  const policy: any = await getPolicyPageBySlug('terms').catch(() => null);
  const title = policy?.title || 'Terms & Conditions';
  const summary = policy?.summary || 'Last updated: September 2026';
  const content = policy?.content || fallbackTerms;

  return <PolicyView title={title} summary={summary} content={content} />;
}
