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
import { OG_IMAGE, SITE_DESCRIPTION as description, SITE_TITLE as title, SITE_URL } from '@/data/site'
import { siteJsonLd } from '@/data/structuredData'
import '@/styles/globals.css'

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
        <JsonLd data={siteJsonLd()} />
        <ThemeProvider>
          <StickyMobileNav />
          <div className="flex min-h-dvh flex-col md:flex-row">
            {/* Width in vw, not %, so the sidebar stays put when only one of the pages has a scrollbar */}
            <header className="site-sidebar relative top-0 z-10 grid p-10 transition-[flex-basis,padding] duration-200 ease-out motion-reduce:transition-none md:sticky md:min-h-dvh md:min-w-0 md:shrink-0 md:basis-[calc(100vw/3)] md:self-start xl:p-12 2xl:basis-[25vw] mini:basis-20 mini:px-4 mini:py-6">
              <SidebarToggle />
              <Sidebar />
            </header>
            {/* One column in the middle, as wide on every page */}
            <main
              id="content"
              tabIndex={-1}
              className="custom-main grid flex-1 grid-cols-[minmax(0,56rem)] place-content-center px-5 py-10 outline-none min-[400px]:px-6 md:basis-8/12 md:p-10 xl:p-12 2xl:basis-9/12"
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
