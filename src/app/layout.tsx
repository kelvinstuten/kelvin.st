import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import JsonLd from '@/components/JsonLd'
import MovingBackground from '@/components/background/MovingBackground'
import Sidebar from '@/components/sidebar'
import SidebarToggle from '@/components/SidebarToggle'
import { sidebarScript } from '@/components/sidebarScript'
import StickyMobileNav from '@/components/StickyMobileNav'
import ThemeProvider from '@/components/ThemeProvider'
import { EMAIL, OG_IMAGE, PERSON_ID, SITE_DESCRIPTION as description, SITE_URL, SOCIALS, WEBSITE_ID } from '@/data/site'
import { skills } from '@/data/skills'
import '@/styles/globals.css'

const title = 'Kelvin Stuten | DevOps Tech Lead'

// Colour of the browser's own bar on phones, matching the sidebar
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#012030' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    type: 'website',
    url: SITE_URL,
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
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: 'Kelvin Stuten',
      alternateName: 'kelvin.st',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Kelvin Stuten',
      url: SITE_URL,
      jobTitle: 'DevOps Tech Lead',
      hasOccupation: { '@type': 'Occupation', name: 'DevOps Tech Lead' },
      email: EMAIL,
      image: `${SITE_URL}/images/kelvin-stuten-2026.jpg`,
      sameAs: SOCIALS.map(({ href }) => href),
      knowsAbout: skills,
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: sidebarScript }} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:font-semibold focus:text-[#012030] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-sky-500"
        >
          Skip to content
        </a>
        <JsonLd data={structuredData} />
        <ThemeProvider>
          <StickyMobileNav />
          <div className="flex min-h-dvh flex-col md:flex-row">
            {/* Width in vw, not %, so the sidebar stays put when only one of the pages has a scrollbar */}
            <header className="site-sidebar relative top-0 z-10 grid p-10 transition-[flex-basis,padding] duration-200 ease-out motion-reduce:transition-none md:sticky md:min-h-dvh md:min-w-0 md:shrink-0 md:basis-[calc(100vw/3)] md:self-start xl:p-12 2xl:basis-[25vw] mini:basis-20 mini:px-4 mini:py-6">
              <SidebarToggle />
              <Sidebar />
            </header>
            <main
              id="content"
              tabIndex={-1}
              className="custom-main grid flex-1 grid-cols-[minmax(0,64rem)] place-content-center px-5 py-10 outline-none min-[400px]:px-6 md:basis-8/12 md:p-10 xl:p-12 2xl:basis-9/12"
            >
              <MovingBackground />
              {children}
            </main>
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
