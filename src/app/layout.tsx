import './globals.css'
import type { Metadata } from 'next'
import { ClientProviders } from './client-providers'

export const metadata: Metadata = {
  metadataBase: new URL('https://aquaprime.gg'),
  title: 'AquaPrime — Indie Game Studio & Shared Universe',
  description: 'AquaPrime is an indie game studio building strange, connected games in one universe — Platypus Passions, AquaPrime on OpenHome, and Moonshard.',
  openGraph: {
    title: 'AquaPrime — Indie Game Studio & Shared Universe',
    description: 'An indie game studio building strange, connected games in one universe: Platypus Passions, AquaPrime Voice RPG on OpenHome, and Moonshard.',
    url: 'https://aquaprime.gg',
    siteName: 'AquaPrime',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AquaPrime — Indie Game Studio & Shared Universe',
    description: 'An indie game studio building strange, connected games in one universe: Platypus Passions, AquaPrime Voice RPG on OpenHome, and Moonshard.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-touch-icon.png' }
    ],
    other: [
      {
        rel: 'manifest',
        url: '/site.webmanifest'
      }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
