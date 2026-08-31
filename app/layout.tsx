import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import { Navbar } from '@/components/navbar';

/**
 * Inter at weight 300 + 400 — open-source Sohne substitute (design.md)
 * ss01 is applied via globals.css at the html element level.
 */
const inter = Inter({
  weight: ['300', '400'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'autoGTM — Go to Market, Built to Scale, AI Native',
  description:
    'We design, build and operate composable GTM and CRM systems for B2B startups, scale-ups and funds. Best-in-class tools like Attio, Clay and lemlist, assembled into one stack and structured for AI agents.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        className={inter.className}
        style={{
          fontFamily: 'Inter, "SF Pro Display", system-ui, -apple-system, sans-serif',
          fontFeatureSettings: '"ss01"', // globally enabled — Stripe spec
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        }}
      >
        <Navbar />
        {children}
        <Toaster
          toastOptions={{
            style: {
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '15px',
              fontWeight: 300,
              color: '#0d253d',
              border: '1px solid #e3e8ee',
              borderRadius: '6px',
              boxShadow: 'rgba(0,55,112,0.08) 0 8px 24px, rgba(0,55,112,0.04) 0 2px 6px',
            },
          }}
        />
      </body>
    </html>
  );
}
