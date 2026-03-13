import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import Providers from './providers';

const outfit = Outfit({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'Indian IMEI & MNP Checker | Verify Device & Porting Status',
    template: '%s | Indian IMEI Checker'
  },
  description: 'Free tool to check IMEI validation, device specifications, blacklist status, and MNP porting details for Indian mobile numbers. Supports Airtel, Jio, Vi, and BSNL.',
  keywords: ['IMEI check India', 'MNP status', 'mobile number portability', 'check phone blacklist', 'Airtel', 'Jio', 'Vi', 'BSNL', 'device verification'],
  creator: 'IMEI Checker India',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://imeichecker.in',
    title: 'Indian IMEI & MNP Checker',
    description: 'Verify device authenticity and check MNP status for Indian mobile numbers.',
    siteName: 'Indian IMEI Checker',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indian IMEI & MNP Checker',
    description: 'Fast, free, and secure IMEI & MNP lookup for India.',
    creator: '@imeichecker_in',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={outfit.className}>
        <Providers>
          {children}
        </Providers>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
