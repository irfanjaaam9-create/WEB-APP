import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-heading' });

export const metadata: Metadata = {
  title: 'China Machinery Inspection and FAT Support | MachineGate',
  description: 'MachineGate provides independent supplier verification, production monitoring, factory acceptance support and loading supervision for overseas machinery buyers purchasing from China.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased bg-white`}>
        {children}
      </body>
    </html>
  );
}
