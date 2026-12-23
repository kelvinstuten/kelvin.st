// Site address and the structured-data ids that pages link to (the Person and the WebSite, see siteJsonLd)
export const SITE_URL = 'https://kelvin.st'
export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const SITE_TITLE = 'Kelvin Stuten | DevOps Tech Lead'
export const SITE_DESCRIPTION =
  'Kelvin Stuten is a DevOps Tech Lead specializing in Azure, Kubernetes, CI/CD pipelines, AI agents and cloud-native web development.'

export const EMAIL = 'hello@kelvin.st'
export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kelvinstuten' },
  { label: 'GitHub', href: 'https://github.com/kelvinstuten' },
  { label: 'Instagram', href: 'https://www.instagram.com/kelvinstuten' },
] as const

// Large link-preview image (1280x640), used by every page
export const OG_IMAGE = { url: '/images/og-image.png', width: 1280, height: 640, alt: 'Kelvin Stuten, DevOps Tech Lead' }

// <link rel="alternate"> to /llms.txt on every page, so AI crawlers that read the HTML find the summary
export const LLMS_TXT_ALTERNATE = { 'text/plain': '/llms.txt' }
