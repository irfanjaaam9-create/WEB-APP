import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IHeroSlide {
  imageUrl: string;
  public_id?: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  order: number;
}

export interface INavItem {
  label: string;
  href: string;
}

export interface IHomeMetric {
  value: string;
  label: string;
}

export interface ICapabilityCard {
  title: string;
  body: string;
}

export interface IArticle {
  id?: string;
  title: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  publishedAt?: Date;
}

export interface IFAQItem {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export interface IServicePackage {
  id?: string;
  title: string;
  priceUsd?: number | null;
  priceSuffix?: string;
  badge?: string;
  features?: string[];
  ctaText?: string;
  isCustomQuote?: boolean;
  orderIndex?: number;
}

export interface IMachineryItem {
  id?: string;
  name: string;
  categoryId?: string;
  overview: string;
  applications?: string;
  outputCapacity?: string;
  specifications?: string;
}

export interface IMachineryCategory {
  id: string;
  name: string;
  slug: string;
  overview: string;
  featuredImage?: string;
}

export interface ISiteSettings extends Document {
  key: 'global';
  logoUrl?: string;
  heroSlides: IHeroSlide[];
  homeIntroTitle?: string;
  homeIntroBody?: string;
  capabilitiesTitle?: string;
  capabilitiesBody?: string;
  capabilitiesItems: string[];
  capabilitiesCtaText?: string;
  capabilitiesCtaLink?: string;
  homeMetrics: IHomeMetric[];
  capabilitiesImage?: string;
  capabilityCards: ICapabilityCard[];
  contactEmail: string;
  contactPhone: string;
  contactPhone2?: string;
  whatsapp: string;
  wechat?: string;
  generalEmail?: string;
  supportEmail?: string;
  directEmail?: string;
  linkedin?: string;
  facebook?: string;
  youtube?: string;
  instagram?: string;
  companyName: string;
  companyTagline: string;
  footerText: string;
  address?: string;
  officeHours?: string;
  navItems: INavItem[];
  footerLinks: INavItem[];
  blogPosts: IArticle[];
  faqs: IFAQItem[];
  servicePackages: IServicePackage[];
  machineryCatalog: IMachineryItem[];
  machineryCategories: IMachineryCategory[];
  updatedAt: Date;
}

const HeroSlideSchema = new Schema<IHeroSlide>(
  {
    imageUrl: { type: String, required: true },
    public_id: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    ctaText: { type: String, default: 'Contact Us' },
    ctaLink: { type: String, default: '/contact' },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: 'global' },
    logoUrl: { type: String, default: '' },
    heroSlides: [HeroSlideSchema],
    homeIntroTitle: {
      type: String,
      default: 'Reliable manufacturing and sourcing from China for industrial equipment buyers',
    },
    homeIntroBody: {
      type: String,
      default: 'We help companies source machinery, industrial systems, and production equipment with verified factories, direct communication, and practical export support.',
    },
    capabilitiesTitle: { type: String, default: 'Reliable Manufacturing & Quality Control' },
    capabilitiesBody: {
      type: String,
      default: 'MachineGate is a China-based sourcing and export partner for overseas machinery buyers.',
    },
    capabilitiesItems: {
      type: [String],
      default: [
        'Manufacturer shortlisting and quotation comparison',
        'Factory verification and negotiation',
        'Inspection and test run before balance payment',
        'Loading supervision and export documents',
      ],
    },
    capabilitiesCtaText: { type: String, default: 'Learn More About Us' },
    capabilitiesCtaLink: { type: String, default: '/about' },
    homeMetrics: {
      type: [
        {
          value: { type: String, required: true },
          label: { type: String, required: true },
        },
      ],
      default: [
        { value: 'Qingdao', label: 'Based in China' },
        { value: 'EN · 中文', label: 'Languages' },
      ],
    },
    capabilitiesImage: { type: String, default: '' },
    capabilityCards: {
      type: [
        { title: { type: String, required: true }, body: { type: String, required: true } },
      ],
      default: [
        { title: 'Source', body: 'We shortlist manufacturers that build your machine.' },
        { title: 'Verify', body: 'We inspect the machine in person before you pay the balance.' },
        { title: 'Ship', body: 'We supervise packing, loading and export documents.' },
      ],
    },
    contactEmail: { type: String, default: 'projects@machinegatechina.com' },
    contactPhone: { type: String, default: '' },
    contactPhone2: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    wechat: { type: String, default: '' },
    generalEmail: { type: String, default: '' },
    supportEmail: { type: String, default: '' },
    directEmail: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    facebook: { type: String, default: '' },
    youtube: { type: String, default: '' },
    instagram: { type: String, default: '' },
    companyName: { type: String, default: 'MachineGate' },
    companyTagline: { type: String, default: 'Machinery sourcing and export partner in China' },
    footerText: {
      type: String,
      default: '© MachineGate. All rights reserved.',
    },
    address: {
      type: String,
      default: 'Qingdao, Shandong, China',
    },
    officeHours: {
      type: String,
      default: 'Mon - Sat: 9:00 AM - 6:00 PM (China Standard Time)',
    },
    navItems: {
      type: [
        {
          label: { type: String, default: 'Home' },
          href: { type: String, default: '/' },
        },
      ],
      default: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Products', href: '/products' },
        { label: 'Cases', href: '/cases' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    footerLinks: {
      type: [
        {
          label: { type: String, default: 'Terms' },
          href: { type: String, default: '/terms' },
        },
      ],
      default: [
        { label: 'Terms', href: '/terms' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Refund Policy', href: '/refund-policy' },
      ],
    },
    blogPosts: { type: [Object], default: [] },
    faqs: { type: [Object], default: [] },
    servicePackages: { type: [Object], default: [] },
    machineryCatalog: { type: [Object], default: [] },
    machineryCategories: { type: [Object], default: [] },
  },
  { timestamps: true }
);

const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ??
  mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);

export default SiteSettings;
