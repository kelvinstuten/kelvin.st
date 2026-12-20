import { MetadataRoute } from 'next'

// No lastModified: a build date is not a real change date, and Google ignores unreliable dates
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://kelvin.st',
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://kelvin.st/projects',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      // Summary for AI assistants; listed so crawlers that follow the sitemap find it too
      url: 'https://kelvin.st/llms.txt',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
