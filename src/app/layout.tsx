import type { Metadata } from 'next'

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { Inter } from 'next/font/google'

import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false

import Sidebar from '../components/sidebar';
import SidebarToggle from '@/components/SidebarToggle'
import { sidebarScript } from '@/components/sidebarScript'
import { skills } from '@/data/skills';
import { SITE_URL, PERSON_ID, WEBSITE_ID, SITE_DESCRIPTION, OG_IMAGE } from '@/data/site';
import ThemeProvider from '../components/ThemeProvider';
import ThemeToggle from '../components/ThemeToggle';
import StickyMobileNav from '../components/StickyMobileNav';

import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

const siteUrl = SITE_URL
const title = 'Kelvin Stuten | DevOps Tech Lead'
const description = SITE_DESCRIPTION

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description,
    // Landscape image so shared links get a large preview card
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE.url],
  },
}

// Site-wide structured data (schema.org): the WebSite (site name) and the Person it is about.
// Page-specific data lives with the page (ProfilePage on /, CollectionPage on /projects). Only describe what is visible.
const personId = PERSON_ID
const websiteId = WEBSITE_ID
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: 'Kelvin Stuten',
      alternateName: 'kelvin.st',
      publisher: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Kelvin Stuten',
      url: siteUrl,
      jobTitle: 'DevOps Tech Lead',
      hasOccupation: { '@type': 'Occupation', name: 'DevOps Tech Lead' },
      email: 'hello@kelvin.st',
      image: `${siteUrl}/images/kelvin-stuten-2026.jpg`,
      sameAs: [
        'https://www.linkedin.com/in/kelvinstuten',
        'https://github.com/kelvinstuten',
        'https://www.instagram.com/kelvinstuten',
      ],
      knowsAbout: skills,
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script dangerouslySetInnerHTML={{ __html: sidebarScript }} />
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
          <ThemeToggle />
          <StickyMobileNav />
          <div className="font-sans flex min-h-dvh flex-col md:flex-row">
            {/* Width in vw, not %, so the sidebar stays put when only one of the pages has a scrollbar */}
            <div className="site-sidebar z-10 grid p-10 top-0 relative md:sticky md:self-start md:min-h-dvh md:p-10 xl:p-12 md:shrink-0 md:basis-[calc(100vw/3)] 2xl:basis-[25vw] md:min-w-0 mini:basis-20 mini:px-4 mini:py-6 transition-[flex-basis,padding] duration-200 ease-out motion-reduce:transition-none">
              <SidebarToggle />
              <Sidebar/>
            </div>
            <main className="custom-main grid grid-cols-[minmax(0,64rem)] flex-1 p-10 md:p-10 xl:p-12 place-content-center md:basis-8/12 2xl:basis-9/12">
              {children}
              <Analytics />
              <SpeedInsights />
            </main>
        </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
