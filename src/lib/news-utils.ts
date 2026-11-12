import { XMLParser, XMLValidator } from 'fast-xml-parser';
export const FEED_SOURCES = [
  { name: 'BBC Technology', url: 'https://feeds.bbci.co.uk/news/technology/rss.xml' },
  { name: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
  { name: 'Cybersolutiononline', url: 'https://www.cybersolutiononline.com/feed/' },
];
export function allowedFeedUrl(value: string) {
  if (!FEED_SOURCES.some(source => source.url === value)) throw new Error('Choose a supported RSS source.');
  return value;
}
export function safeLink(value: string) {
  try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password ? u.href : null; } catch { return null; }
}
export function plainText(value: unknown) {
  const text = typeof value === 'object' && value !== null && '#text' in value ? String(value['#text']) : String(value ?? '');
  return text.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();
}
export function parseFeed(xml: string) {
  if (xml.length > 2000000 || /<!DOCTYPE|<!ENTITY/i.test(xml) || XMLValidator.validate(xml) !== true) throw new Error('The RSS feed is invalid or too large.');
  const parsed = new XMLParser({ ignoreAttributes: false, processEntities: false }).parse(xml);
  const raw = parsed.rss?.channel?.item ?? parsed.feed?.entry;
  if (!raw) throw new Error('This source has no RSS or Atom entries.');
  const entries = Array.isArray(raw) ? raw : [raw];
  return entries.slice(0, 30).flatMap((entry: Record<string, unknown>) => {
    const links = Array.isArray(entry.link) ? entry.link : [entry.link];
    const link = links.find((l: any) => typeof l === 'string' || !l?.['@_rel'] || l?.['@_rel'] === 'alternate');
    const url = safeLink(typeof link === 'string' ? link : link?.['@_href'] ?? '');
    const title = plainText(entry.title).slice(0, 200);
    if (!url || !title) return [];
    const body = plainText(entry.description ?? entry.summary ?? entry.content).slice(0, 20000);
    return [{ title, body, excerpt: body.slice(0, 300), source_url: url }];
  });
}
export function escapeXml(value: string) { return value.replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c] ?? c); }
export function newsHead(title: string, description: string) { return { meta: [{ title: `${title} — Cybersolutiononline` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — Cybersolutiononline` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
