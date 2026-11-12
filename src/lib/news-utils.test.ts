import { describe, it, expect } from 'vitest';
import { allowedFeedUrl, parseFeed, escapeXml } from './news-utils';
describe('RSS security and import', () => {
  it('rejects private or unknown feed sources', () => { expect(() => allowedFeedUrl('http://127.0.0.1/')).toThrow(); expect(() => allowedFeedUrl('https://attacker.test/feed')).toThrow(); });
  it('accepts supported RSS sources', () => expect(allowedFeedUrl('https://feeds.bbci.co.uk/news/technology/rss.xml')).toBe('https://feeds.bbci.co.uk/news/technology/rss.xml'));
  it('imports RSS as plain text and discards executable links', () => { expect(parseFeed('<rss><channel><item><title>Update</title><link>https://example.com/post</link><description><![CDATA[<b>Hello</b>]]></description></item><item><title>Bad</title><link>javascript:alert(1)</link></item></channel></rss>')).toEqual([{title:'Update',body:'Hello',excerpt:'Hello',source_url:'https://example.com/post'}]); });
  it('rejects entity declarations', () => expect(() => parseFeed('<!DOCTYPE rss><rss/>')).toThrow());
  it('escapes XML in exported posts', () => expect(escapeXml('A & <B>')).toBe('A &amp; &lt;B&gt;'));
});
