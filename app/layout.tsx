import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'OmniReach — AI-Powered Multi-Channel Marketing',
    template: '%s | OmniReach',
  },
  description: 'Send personalized messages across WhatsApp, Email, SMS, and more — powered by AI.',
  keywords: ['WhatsApp marketing', 'multi-channel messaging', 'marketing automation', 'AI marketing', 'omnichannel'],
  authors: [{ name: 'OmniReach' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: APP_URL,
    siteName: 'OmniReach',
    title: 'OmniReach — AI-Powered Multi-Channel Marketing',
    description: 'Send personalized messages across WhatsApp, Email, SMS, and more — powered by AI.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OmniReach — AI-Powered Multi-Channel Marketing',
    description: 'Send personalized messages across WhatsApp, Email, SMS, and more — powered by AI.',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            {children}
            <Toaster richColors position="top-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
