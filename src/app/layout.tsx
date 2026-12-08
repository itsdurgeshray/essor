import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'], weight: ['300', '400', '500', '600'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], weight: ['400', '500'] });

export const metadata: Metadata = {
  title: 'Essor | Growth for architecture, interior design and real estate firms',
  description: 'Build a ₹1 Cr to ₹10 Cr monthly project pipeline with an integrated growth system: website redesign, technology, branding, CRO, performance marketing and AI-powered search visibility.',
  icons: { icon: '/brand/essor-mark.svg' },
};

export const viewport: Viewport = { themeColor: '#F3F1EC' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
