import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Geist, Noto_Sans_Myanmar } from 'next/font/google'
import { LocaleProvider } from '@/components/i18n'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500', '600'] })
const myanmar = Noto_Sans_Myanmar({ subsets: ['myanmar'], variable: '--font-myanmar', weight: ['400', '500', '600'] })

export const metadata: Metadata = {
  title: 'Htet & Hnin — A Wedding Celebration',
  description: 'Join Htet and Hnin for two beautiful wedding celebrations in Yangon and Mawlamyinekyun, Myanmar.',
  applicationName: 'Htet & Hnin Wedding Invitation',
  openGraph: { title: 'Htet & Hnin — A Wedding Celebration', description: 'Two beautiful days, made unforgettable with the people we love.', type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#faf7f1', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="my" className="bg-background"><body className={`${geist.variable} ${cormorant.variable} ${myanmar.variable} font-sans antialiased`}><LocaleProvider>{children}</LocaleProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
