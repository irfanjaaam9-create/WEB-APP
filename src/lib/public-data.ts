import 'server-only';
import { connectDB } from '@/lib/mongodb';
import SiteSettings from '@/models/SiteSettings';
import Product from '@/models/Product';
import CaseStudy from '@/models/CaseStudy';
import { getPublishedPolicyPages } from '@/lib/policy-pages';
import { machineryCategories, type MachineryCategory } from '@/lib/catalog';

/**
 * Public-facing data helpers.
 *
 * Every helper here is defensive: if the database is unreachable the public
 * site still renders with sensible defaults instead of crashing. Values left
 * over from the original oxygen-equipment template are filtered out so they
 * can never appear on the MachineGate site.
 */

const LEGACY_PATTERN = /zoy|oxygen generat|hyperbaric|hunan province/i;

function clean(value: unknown, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed || LEGACY_PATTERN.test(trimmed)) return fallback;
  return trimmed;
}

function plain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

async function withTimeout<T>(promise: Promise<T>, ms = 9000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Database timeout')), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export const DEFAULT_EMAIL = 'projects@machinegatechina.com';

export type PublicSettings = {
  companyName: string;
  logoUrl: string;
  contactEmail: string;
  contactPhone: string;
  contactPhone2: string;
  whatsapp: string;
  wechat: string;
  generalEmail: string;
  supportEmail: string;
  directEmail: string;
  address: string;
  officeHours: string;
  linkedin: string;
  facebook: string;
  youtube: string;
  instagram: string;
  heroSlides: { imageUrl: string; title: string; subtitle?: string; ctaText?: string; ctaLink?: string }[];
  faqs: { question: string; answer: string }[];
  policyPages: { title: string; slug: string }[];
  adminCategories: { id: string; name: string; slug: string; overview: string; featuredImage?: string }[];
  adminMachines: { id: string; name: string; categoryId?: string; overview: string; applications?: string; outputCapacity?: string; specifications?: string }[];
};

const defaults: PublicSettings = {
  companyName: 'MachineGate',
  logoUrl: '',
  contactEmail: DEFAULT_EMAIL,
  contactPhone: '',
  contactPhone2: '',
  // Used until the matching field is filled in under Admin > Site Settings.
  whatsapp: '+86 197 1202 0155',
  wechat: '+86 197 1202 0155',
  generalEmail: 'contact@machinegatechina.com',
  supportEmail: 'support@machinegatechina.com',
  directEmail: 'saim@machinegatechina.com',
  address: 'Qingdao, Shandong, China',
  officeHours: 'Mon to Sat, 9:00 to 18:00 China Standard Time (GMT+8)',
  linkedin: 'https://www.linkedin.com/in/fareed-zahid-b50a05263',
  facebook: '',
  youtube: '',
  instagram: 'https://www.instagram.com/machinegate155',
  heroSlides: [],
  faqs: [],
  policyPages: [],
  adminCategories: [],
  adminMachines: [],
};

export async function getPublicSettings(): Promise<PublicSettings> {
  try {
    const [raw, policies] = await withTimeout(
      (async () => {
        await connectDB();
        const settings = await SiteSettings.findOne({ key: 'global' }).lean();
        const pages = await getPublishedPolicyPages().catch(() => []);
        return [settings, pages] as const;
      })()
    );

    const s: any = raw ? plain(raw) : {};
    return {
      companyName: clean(s.companyName, defaults.companyName),
      logoUrl: clean(s.logoUrl),
      contactEmail: clean(s.contactEmail, defaults.contactEmail),
      contactPhone: clean(s.contactPhone),
      contactPhone2: clean(s.contactPhone2),
      whatsapp: clean(s.whatsapp, defaults.whatsapp),
      wechat: clean(s.wechat, defaults.wechat),
      generalEmail: clean(s.generalEmail, defaults.generalEmail),
      supportEmail: clean(s.supportEmail, defaults.supportEmail),
      directEmail: clean(s.directEmail, defaults.directEmail),
      address: clean(s.address, defaults.address),
      officeHours: clean(s.officeHours, defaults.officeHours),
      linkedin: clean(s.linkedin, defaults.linkedin),
      facebook: clean(s.facebook),
      youtube: clean(s.youtube),
      instagram: clean(s.instagram, defaults.instagram),
      heroSlides: (Array.isArray(s.heroSlides) ? s.heroSlides : [])
        .filter((slide: any) => slide?.imageUrl && !LEGACY_PATTERN.test(`${slide.title} ${slide.subtitle}`))
        .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0)),
      faqs: (Array.isArray(s.faqs) ? s.faqs : [])
        .filter((f: any) => f?.question && f?.answer && !LEGACY_PATTERN.test(`${f.question} ${f.answer}`))
        .map((f: any) => ({ question: f.question, answer: f.answer })),
      policyPages: plain(policies || []).map((p: any) => ({ title: p.title, slug: p.slug })),
      adminCategories: (Array.isArray(s.machineryCategories) ? s.machineryCategories : []).filter((c: any) => c?.slug && c?.name),
      adminMachines: (Array.isArray(s.machineryCatalog) ? s.machineryCatalog : []).filter((m: any) => m?.name),
    };
  } catch (error) {
    console.error('[public-data] settings unavailable:', error instanceof Error ? error.message : error);
    return defaults;
  }
}

/** Built-in categories, enriched with anything added in the admin "Machinery" section. */
/**
 * Older admin categories that cover the same products as a curated category.
 * They are folded into the curated page instead of being listed twice.
 */
const LEGACY_CATEGORY_ALIASES: Record<string, string> = {
  'pallet-making': 'wood-pallet-machines',
  'biomass-pellet': 'biomass-pellet-lines',
};

/** The category slug plus any older admin slugs that point to it. */
export function categorySlugsFor(slug: string): string[] {
  return [slug, ...Object.keys(LEGACY_CATEGORY_ALIASES).filter((legacy) => LEGACY_CATEGORY_ALIASES[legacy] === slug)];
}

export function mergeCategories(settings: PublicSettings): MachineryCategory[] {
  const merged = machineryCategories.map((category) => {
    const admin = settings.adminCategories.find((c) => c.slug === category.slug);
    if (admin) {
      return { ...category, adminId: admin.id, image: admin.featuredImage || category.image, overview: admin.overview || category.overview };
    }
    // Keep the curated text and photos, but link the older admin category so its machines still show here.
    const legacy = settings.adminCategories.find((c) => LEGACY_CATEGORY_ALIASES[c.slug] === category.slug);
    return legacy ? { ...category, adminId: legacy.id } : category;
  });

  for (const admin of settings.adminCategories) {
    if (merged.some((c) => c.slug === admin.slug)) continue;
    if (LEGACY_CATEGORY_ALIASES[admin.slug]) continue;
    if (LEGACY_PATTERN.test(`${admin.name} ${admin.overview}`)) continue;
    merged.splice(merged.length - 1, 0, {
      slug: admin.slug,
      adminId: admin.id,
      name: admin.name,
      short: admin.overview?.split('.')[0] || admin.name,
      overview: admin.overview || '',
      image: admin.featuredImage || undefined,
      machines: [],
      buyers: [],
      checks: [],
    });
  }
  return merged;
}

export async function getPublishedProducts(filter: Record<string, unknown> = {}, limit = 60) {
  try {
    return await withTimeout(
      (async () => {
        await connectDB();
        const items = await Product.find({ isPublished: true, ...filter }).sort({ isFeatured: -1, createdAt: -1 }).limit(limit).lean();
        return plain(items) as any[];
      })()
    );
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string) {
  try {
    return await withTimeout(
      (async () => {
        await connectDB();
        const item = await Product.findOne({ slug, isPublished: true }).lean();
        return item ? (plain(item) as any) : null;
      })()
    );
  } catch {
    return null;
  }
}

export async function getPublishedCases(limit = 30) {
  try {
    return await withTimeout(
      (async () => {
        await connectDB();
        const items = await CaseStudy.find({ isPublished: true }).sort({ publishedAt: -1 }).limit(limit).lean();
        return (plain(items) as any[]).filter((c) => !LEGACY_PATTERN.test(`${c.title} ${c.excerpt} ${c.clientName}`));
      })()
    );
  } catch {
    return [];
  }
}

export async function getCaseBySlug(slug: string) {
  try {
    return await withTimeout(
      (async () => {
        await connectDB();
        const item = await CaseStudy.findOne({ slug, isPublished: true }).lean();
        return item ? (plain(item) as any) : null;
      })()
    );
  } catch {
    return null;
  }
}

export function specsToEntries(specs: unknown): [string, string][] {
  if (!specs) return [];
  if (specs instanceof Map) return Array.from(specs.entries()) as [string, string][];
  if (typeof specs === 'object') return Object.entries(specs as Record<string, string>).filter(([, v]) => v);
  return [];
}

export function whatsappHref(number: string, text?: string) {
  const digits = number.replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
