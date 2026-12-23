import { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/site'
import { projectsInOrder } from '@/data/projects'
import { labPages } from '@/data/lab'

// No lastModified for pages: a build date is not a real change date, and Google ignores unreliable dates.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/projects`, priority: 0.8 },
    ...projectsInOrder.map(({ slug }) => ({ url: `${SITE_URL}/projects/${slug}`, priority: 0.8 })),
    { url: `${SITE_URL}/lab`, priority: 0.6 },
    ...labPages.map(({ slug }) => ({ url: `${SITE_URL}/lab/${slug}`, priority: 0.6 })),
    { url: `${SITE_URL}/contact`, priority: 0.5 },
    // Summary for AI assistants; listed so crawlers that follow the sitemap find it too
    { url: `${SITE_URL}/llms.txt`, priority: 0.5 },
  ]
}
