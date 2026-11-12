import { createFileRoute } from '@tanstack/react-router';
import { escapeXml } from '@/lib/news-utils';
export const Route = createFileRoute('/api/public/rss')({ server: { handlers: { GET: async () => {
  const { publishedNews } = await import('@/lib/news.server');
  const base = 'https://cybersolutiononline.lovable.app';
  try { const posts = await publishedNews(); const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Cybersolutiononline Eshop Ltd — News</title><link>${base}/news</link><description>Company updates, technology insights and offers.</description><language>en</language><atom:link href="${base}/api/public/rss" rel="self" type="application/rss+xml"/>${posts.map(post => `<item><title>${escapeXml(post.title)}</title><link>${base}/news/${post.id}</link><guid isPermaLink="true">${base}/news/${post.id}</guid><description>${escapeXml(post.excerpt || post.body)}</description><category>${escapeXml(post.category)}</category><pubDate>${new Date(post.created_at).toUTCString()}</pubDate></item>`).join('')}</channel></rss>`; return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'X-Content-Type-Options': 'nosniff' } }); } catch { return new Response('News feed temporarily unavailable', { status: 503 }); }
} } } });
