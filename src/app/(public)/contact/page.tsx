import type { Metadata } from 'next';
import { Mail, MessageCircle, MessagesSquare, Phone, MapPin, Clock } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import InquiryForm from '@/components/site/InquiryForm';
import { getPublicSettings, mergeCategories, whatsappHref } from '@/lib/public-data';
import { services } from '@/lib/catalog';
import { pageMeta, webPageSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import LinkedInIcon from '@/components/site/LinkedInIcon';
import InstagramIcon from '@/components/site/InstagramIcon';

export const metadata: Metadata = pageMeta({
  title: 'Contact: Request a Machinery Quotation',
  description: 'Send your machinery requirements to MachineGate in Qingdao. We reply within one business day.',
  path: '/contact',
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || '';
  const settings = await getPublicSettings();
  const categories = mergeCategories(settings).map((c) => c.name);
  const interest = one(sp.interest);
  const product = one(sp.product);
  const service = one(sp.service);
  const wa = whatsappHref(settings.whatsapp, 'Hello MachineGate, I have a machinery requirement.');
  const emails = [
    { label: 'Quotes and new projects', address: settings.contactEmail },
    { label: 'General enquiries', address: settings.generalEmail },
    { label: 'After-sales support', address: settings.supportEmail },
    { label: 'Personal (Saim)', address: settings.directEmail },
  ].filter((e, i, all) => e.address && all.findIndex((x) => x.address === e.address) === i);

  return (
    <>
      <JsonLd data={webPageSchema({ type: 'ContactPage', name: 'Contact MachineGate', description: 'Send machinery requirements to MachineGate in Qingdao, China.', path: '/contact' })} />
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need to produce."
        intro="A short brief is enough to start. We reply within one business day with questions, an approach and next steps."
        image="/media/inspection-samples.jpg"
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="bg-paper pb-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="-mt-16 lg:col-span-8 relative z-10">
            <InquiryForm
              categories={categories}
              services={services.map((s) => s.name)}
              defaults={{
                machineryType: categories.includes(interest) ? interest : interest && !product ? interest : '',
                requiredService: service,
                productRef: product || (interest && !categories.includes(interest) ? interest : ''),
              }}
            />
          </div>
          <aside className="pt-12 lg:col-span-4 lg:pt-20">
            <div className="eyebrow text-steel">Direct contact</div>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noreferrer" className="flex items-start gap-4 py-5 hover:text-signal-deep">
                    <MessageCircle className="mt-0.5 h-5 w-5 text-[#1faa53]" />
                    <span><span className="block text-xs uppercase tracking-[0.14em] text-steel">WhatsApp, fastest reply</span><span className="font-medium">{settings.whatsapp}</span></span>
                  </a>
                </li>
              )}
              {settings.wechat && (
                <li className="flex items-start gap-4 py-5">
                  <MessagesSquare className="mt-0.5 h-5 w-5 text-[#07c160]" />
                  <span><span className="block text-xs uppercase tracking-[0.14em] text-steel">WeChat</span><span className="font-medium select-all">{settings.wechat}</span></span>
                </li>
              )}
              {emails.map((e) => (
                <li key={e.address}>
                  <a href={`mailto:${e.address}`} className="flex items-start gap-4 py-5 hover:text-signal-deep">
                    <Mail className="mt-0.5 h-5 w-5 text-steel" />
                    <span><span className="block text-xs uppercase tracking-[0.14em] text-steel">{e.label}</span><span className="font-medium break-all">{e.address}</span></span>
                  </a>
                </li>
              ))}
              {settings.linkedin && (
                <li>
                  <a href={settings.linkedin} target="_blank" rel="noopener" className="flex items-start gap-4 py-5 hover:text-signal-deep">
                    <LinkedInIcon className="mt-0.5 h-5 w-5 text-[#0a66c2]" />
                    <span><span className="block text-xs uppercase tracking-[0.14em] text-steel">LinkedIn</span><span className="font-medium">Connect on LinkedIn</span></span>
                  </a>
                </li>
              )}
              {settings.instagram && (
                <li>
                  <a href={settings.instagram} target="_blank" rel="noopener" className="flex items-start gap-4 py-5 hover:text-signal-deep">
                    <InstagramIcon className="mt-0.5 h-5 w-5 text-[#d62976]" />
                    <span><span className="block text-xs uppercase tracking-[0.14em] text-steel">Instagram</span><span className="font-medium">@machinegate155</span></span>
                  </a>
                </li>
              )}
              {settings.contactPhone && (
                <li>
                  <a href={`tel:${settings.contactPhone}`} className="flex items-center gap-4 py-5 hover:text-signal-deep">
                    <Phone className="h-5 w-5 text-steel" /> <span className="font-medium">{settings.contactPhone}</span>
                  </a>
                </li>
              )}
              <li className="flex items-center gap-4 py-5"><MapPin className="h-5 w-5 text-steel" /> {settings.address}</li>
              <li className="flex items-center gap-4 py-5"><Clock className="h-5 w-5 text-steel" /> <span className="text-[15px]">{settings.officeHours}</span></li>
            </ul>

            <div className="mt-12 bg-ink p-8 text-white">
              <div className="eyebrow text-signal">What happens next</div>
              <ol className="mt-6 space-y-5">
                {[
                  'We read your brief and reply with clarifying questions within one business day.',
                  'We agree the scope and how we are paid, in writing, before any work starts.',
                  'We approach manufacturers and come back with a comparison and our recommendation.',
                ].map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-heading text-xl font-semibold text-white/30">{i + 1}</span>
                    <span className="text-[15px] leading-relaxed text-white/80">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
