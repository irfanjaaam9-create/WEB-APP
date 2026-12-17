import 'server-only';
import { sendMail, mailSender } from '@/lib/mailer';
import { getPublicSettings, whatsappHref } from '@/lib/public-data';
import { machineryCategories } from '@/lib/catalog';

type Enquiry = {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  productRef?: string;
  machineryType?: string;
  requiredService?: string;
  projectStage?: string;
  supplierName?: string;
  depositPaid?: string;
  balancePending?: string;
  shipmentDate?: string;
  budget?: string;
  source?: string;
  message: string;
  attachmentUrl?: string;
  attachmentName?: string;
};

const SITE = 'https://www.machinegatechina.com';
const oneLine = (v: string | undefined, max = 120) => (v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

/** Internal alert to the team, with every field the buyer filled in. Reply goes straight to the buyer. */
export async function notifyTeam(e: Enquiry) {
  const settings = await getPublicSettings();
  const to = process.env.ENQUIRY_NOTIFY_TO?.trim() || settings.contactEmail;
  const topic = oneLine(e.machineryType || e.productRef || e.requiredService, 60) || 'Machinery enquiry';
  const rows: [string, string | undefined][] = [
    ['Name', e.fullName],
    ['Email', e.email],
    ['WhatsApp / phone', e.phone],
    ['Company', e.company],
    ['Country', e.country],
    ['Product line', e.machineryType],
    ['Product reference', e.productRef],
    ['Service', e.requiredService],
    ['Project stage', e.projectStage],
    ['Current supplier', e.supplierName],
    ['Deposit paid', e.depositPaid],
    ['Balance pending', e.balancePending],
    ['Required delivery', e.shipmentDate],
    ['Target budget (USD)', e.budget],
    ['Source page', e.source],
    ['Attachment', e.attachmentUrl ? `${e.attachmentName || 'file'}: ${e.attachmentUrl}` : e.attachmentName],
  ];
  const text = [
    `New enquiry from the website (${new Date().toUTCString()})`,
    '',
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${oneLine(v, 300)}`),
    '',
    'Requirement:',
    e.message,
    '',
    `Open in admin: ${SITE}/admin/inquiries`,
    'Reply to this email to answer the buyer directly.',
  ].join('\n');

  return sendMail({ to, replyTo: e.email, subject: `New enquiry: ${topic} from ${oneLine(e.fullName, 60)}${e.country ? `, ${oneLine(e.country, 40)}` : ''}`, text });
}

/**
 * Instant acknowledgement to the buyer. Deliberately fixed wording: it repeats
 * nothing the visitor typed except a cleaned first name and a known product line,
 * so the form cannot be used to send arbitrary text from our domain.
 */
export async function acknowledgeBuyer(e: Enquiry) {
  const settings = await getPublicSettings();
  const first = (e.fullName.split(/\s+/)[0] || '').replace(/[^\p{L}\p{M}' .-]/gu, '').slice(0, 40);
  const known = machineryCategories.find((c) => c.name === e.machineryType)?.name;
  const wa = whatsappHref(settings.whatsapp);
  const text = [
    `Hello${first ? ` ${first}` : ''},`,
    '',
    `Thank you for contacting MachineGate. We have received your request${known ? ` about ${known.toLowerCase()}` : ''}.`,
    '',
    'We will reply within one business day (Monday to Saturday, China time) with any questions and the next steps.',
    ...(wa ? ['', `If it is urgent, message us on WhatsApp: ${settings.whatsapp} (${wa})`] : []),
    '',
    'Best regards,',
    'MachineGate',
    'China machinery sourcing & export',
    'Qingdao, Shandong, China',
    SITE,
  ].join('\n');

  return sendMail({ to: e.email, replyTo: settings.contactEmail || mailSender(), subject: 'We received your request | MachineGate', text });
}
