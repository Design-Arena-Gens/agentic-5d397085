import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Motivation Niche Analyzer',
  description: 'Identify profitable, low-competition motivational speech niches for YouTube',
  openGraph: {
    title: 'Motivation Niche Analyzer',
    description: 'Identify profitable, low-competition motivational speech niches for YouTube',
    url: 'https://agentic-5d397085.vercel.app',
    siteName: 'Motivation Niche Analyzer',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Motivation Niche Analyzer'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  metadataBase: new URL('https://agentic-5d397085.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
