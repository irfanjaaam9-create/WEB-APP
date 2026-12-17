import type { Metadata } from 'next';
import { Inter, Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const archivo = Archivo({ subsets: ['latin'], variable: '--font-heading', display: 'swap', axes: ['wdth'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', weight: ['400', '500'] });

// Link previews (WhatsApp, LinkedIn, email) need the public address. A localhost value left in
// the hosting settings would break them, so it falls back to the live domain.
const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = envSiteUrl && !/localhost|127\.0\.0\.1/.test(envSiteUrl) ? envSiteUrl : 'https://www.machinegatechina.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MachineGate | Machinery Sourcing & Export Partner in China',
    template: '%s | MachineGate',
  },
  description:
    'MachineGate is a Qingdao-based sourcing and export partner. We find the right Chinese manufacturer, negotiate, inspect every machine on the factory floor and ship it to buyers worldwide.',
  openGraph: {
    type: 'website',
    siteName: 'MachineGate',
    title: 'MachineGate | Machinery Sourcing & Export Partner in China',
    description:
      'Wood pallet machines, roll forming lines, hematology analyzers, pellet plants, poultry equipment and more, sourced, inspected and shipped from China.',
    images: [{ url: '/media/inspection-line.jpg', width: 2200, height: 1650 }],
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
