import type { Metadata } from 'next';
import { Inter, Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/seo';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const archivo = Archivo({ subsets: ['latin'], variable: '--font-heading', display: 'swap', axes: ['wdth'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', weight: ['400', '500'] });

// Search engines and link previews (WhatsApp, LinkedIn, email) need the public address.
// SITE_URL falls back to the live www domain when the hosting value is localhost.
const ogDescription =
  'Wood pallet machines, roll forming lines, hematology analyzers, pellet plants, poultry equipment and more, sourced, inspected and shipped from China.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MachineGate | China Machinery Sourcing & Export Partner',
    template: '%s | MachineGate',
  },
  description:
    'MachineGate is a Qingdao-based sourcing and export partner. We find the right Chinese manufacturer, negotiate, inspect every machine on the factory floor and ship it to buyers worldwide.',
  applicationName: 'MachineGate',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    type: 'website',
    siteName: 'MachineGate',
    locale: 'en_US',
    title: 'MachineGate | China Machinery Sourcing & Export Partner',
    description: ogDescription,
    images: [{ url: '/media/inspection-line.jpg', width: 1920, height: 1440, alt: 'Overseas buyer inspecting a roll forming line in China' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MachineGate | China Machinery Sourcing & Export Partner',
    description: ogDescription,
    images: ['/media/inspection-line.jpg'],
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into these Vercel env vars.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${archivo.variable} ${mono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
