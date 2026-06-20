import type { MetadataRoute } from 'next'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/login', '/signup', '/forgot-password'],
        disallow: [
          '/dashboard',
          '/inbox',
          '/contacts',
          '/campaigns',
          '/automations',
          '/templates',
          '/analytics',
          '/ai',
          '/billing',
          '/settings',
          '/api/',
        ],
      },
    ],
    sitemap: `${APP_URL}/sitemap.xml`,
  }
}
