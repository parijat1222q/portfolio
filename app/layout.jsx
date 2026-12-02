import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE } from './data';

const sans = Space_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = 'Parijat Biswas | Backend Engineer and Open Source Contributor';
const description =
  'Parijat Biswas is a backend engineer from Kolkata. Founding Engineer at Inferred, IdeaJam 2026 winner, and a contributor with 36 merged pull requests across 25 open source projects.';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: '/' },
  keywords: ['Parijat Biswas', 'backend engineer', 'Python', 'Java', 'Node.js', 'open source', 'Kolkata', 'Inferred'],
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: { title, description, url: SITE.url, siteName: SITE.name, type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: '#0b0c0f', colorScheme: 'dark' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
