import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.grapesandsons.com'),
  title: 'Grapes & Sons Excavating | Colorado & Wyoming',
  description: 'Full-service excavation in the Colorado Rockies and southeastern Wyoming.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Grapes & Sons Excavating',
    description: 'Full-service excavation in the Colorado Rockies and southeastern Wyoming.',
    type: 'website',
    images: [{ url: '/og.png', width: 1792, height: 1024, alt: 'Grapes & Sons Excavating in the Colorado Rockies and southeastern Wyoming' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grapes & Sons Excavating',
    description: 'Full-service excavation in the Colorado Rockies and southeastern Wyoming.',
    images: ['/og.png'],
  }, 
};

export default function RootLayout({ children }: Readonly<{ children:React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
