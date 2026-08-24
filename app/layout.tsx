import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, IBM_Plex_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { jsonLd, profile } from '@/lib/profile'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-ibm-plex-mono' })

export const metadata: Metadata = { title: `${profile.name} — ${profile.role}`, description: profile.value, metadataBase: new URL(profile.portfolio), openGraph: { title: `${profile.name} — ${profile.role}`, description: profile.value, type: 'profile', url: profile.portfolio }, icons: { icon: '/icon.png' } }
export const viewport: Viewport = { colorScheme: 'light dark', themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f4f2ed' }, { media: '(prefers-color-scheme: dark)', color: '#20211e' }] }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={`${sans.variable} ${mono.variable} antialiased`}><ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>{children}</ThemeProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
