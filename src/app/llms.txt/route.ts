import { machineryCategories, services } from '@/lib/catalog';
import { categorySeo, absoluteUrl } from '@/lib/seo';
import { serviceContent } from '@/lib/services-content';
import { guides } from '@/lib/guides';

/**
 * /llms.txt: a plain-text summary of the site for AI assistants and answer engines
 * (format proposed at llmstxt.org). Built from the same content as the pages.
 */
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# MachineGate',
    '',
    '> MachineGate is a machinery sourcing and export partner based in Qingdao, Shandong, China. It helps overseas companies buy industrial machinery from Chinese manufacturers: finding and vetting suppliers, negotiating, factory verification, production monitoring, factory acceptance tests, pre-shipment inspection and container loading supervision. MachineGate is not a factory. It works in English with buyers and in Mandarin with manufacturers.',
    '',
    'MachineGate serves manufacturers, importers, distributors and end users worldwide, with a focus on North America, the UK and Europe, Australia and New Zealand, and Latin America. Prices, certificates and lead times are confirmed per project in writing; the site does not publish price lists.',
    '',
    '## Product lines',
    '',
    ...machineryCategories.map((c) => `- [${c.name}](${absoluteUrl(`/equipment/${c.slug}`)}): ${categorySeo[c.slug]?.description || c.short}`),
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/${s.slug}`)}): ${serviceContent[s.slug]?.intro || s.short}`),
    '',
    '## Company',
    '',
    `- [About MachineGate](${absoluteUrl('/about')}): who we are and how we work for the buyer`,
    `- [Projects](${absoluteUrl('/cases')}): sourcing and inspection projects`,
    ...guides.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.description}`),
    `- [Contact and quotation request](${absoluteUrl('/contact')}): send machinery requirements; replies within one business day`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
