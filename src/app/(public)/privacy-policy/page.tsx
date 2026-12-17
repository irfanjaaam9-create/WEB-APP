import React from 'react';
import { getPolicyPageBySlug } from '@/lib/policy-pages';
import PolicyView from '@/components/site/PolicyView';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Privacy Policy', description: 'How MachineGate collects, uses and protects the information you send with a sourcing request.', path: '/privacy-policy' });

export const revalidate = 300;

const fallbackPrivacy = `
  <h2>1. Information We Collect</h2>
  <p>We collect your name, email, phone number, company details, product requirements, and any information needed to evaluate a sourcing request.</p>
  <h2>2. How We Use Your Data</h2>
  <p>Your information is used to assess feasibility, coordinate supplier communication, prepare quotations, and manage client project requests.</p>
  <h2>3. Confidentiality</h2>
  <p>We keep client information confidential and do not sell or share personal information with unrelated third parties.</p>
  <h2>4. Contact</h2>
  <p>If you have questions about privacy, contact our team through the website contact page or the email listed in the contact section.</p>
`;

export default async function PrivacyPolicyPage() {
  const policy: any = await getPolicyPageBySlug('privacy-policy').catch(() => null);
  const title = policy?.title || 'Privacy Policy';
  const summary = policy?.summary || 'Last updated: September 2026';
  const content = policy?.content || fallbackPrivacy;

  return <PolicyView title={title} summary={summary} content={content} />;
}
