import type { MetadataRoute } from 'next'
import { SITE_DESCRIPTION } from '@/data/site'

// Web app manifest: name, colours and icons used when the site is added to a home screen
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kelvin Stuten | DevOps Tech Lead',
    short_name: 'Kelvin Stuten',
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#012030',
    theme_color: '#012030',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
      // Content inside the safe zone, so Android can crop it to a circle or other shape
      { src: '/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
