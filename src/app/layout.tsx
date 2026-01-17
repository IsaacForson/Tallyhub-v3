// TallyHub v3.0 - Root Layout
// Server-side rendered layout with theme support

import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { defaultTheme } from '@/lib/themes';
import { SuppressHydrationWarning } from '@/components/SuppressHydrationWarning';
import '@/styles/globals.scss';

// Primary font
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

// Monospace font for code/numbers
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'TallyHub - Modern Inventory & Business Management',
    template: '%s | TallyHub',
  },
  description: 
    'TallyHub is a comprehensive, cloud-based inventory and business management solution designed for wholesale and retail businesses. Real-time inventory tracking, point-of-sale, and advanced analytics.',
  keywords: [
    'inventory management',
    'POS system',
    'point of sale',
    'stock management',
    'business management',
    'retail software',
    'wholesale management',
  ],
  authors: [{ name: 'TallyHub Team' }],
  creator: 'TallyHub',
  publisher: 'TallyHub',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TallyHub',
    title: 'TallyHub - Modern Inventory & Business Management',
    description: 
      'Comprehensive inventory and POS solution for retail and wholesale businesses.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TallyHub - Modern Inventory & Business Management',
    description: 
      'Comprehensive inventory and POS solution for retail and wholesale businesses.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
};

async function getTheme(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.get('tallyhub-theme')?.value || defaultTheme;
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = await getTheme();

  return (
    <html lang="en" data-theme={theme} className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-base-100 font-sans antialiased" suppressHydrationWarning>
        <SuppressHydrationWarning />
        {children}
      </body>
    </html>
  );
}
