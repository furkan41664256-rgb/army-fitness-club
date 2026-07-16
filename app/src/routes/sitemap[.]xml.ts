import { createFileRoute } from '@tanstack/react-router'

const routes = [
  ['/', '1.0', 'weekly'],
  ['/about', '0.8', 'monthly'],
  ['/membership', '0.9', 'monthly'],
  ['/classes', '0.8', 'monthly'],
  ['/trainers', '0.8', 'monthly'],
  ['/gallery', '0.7', 'monthly'],
  ['/reviews', '0.7', 'monthly'],
  ['/blog', '0.7', 'weekly'],
  ['/contact', '0.8', 'monthly'],
  ['/privacy', '0.3', 'yearly'],
  ['/terms', '0.3', 'yearly'],
]

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const today = new Date().toISOString().split('T')[0]
        const urls = routes
          .map(
            ([path, prio, freq]) =>
              `  <url>\n    <loc>${origin}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`,
          )
          .join('\n')
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          urls,
          '</urlset>',
        ].join('\n')
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
