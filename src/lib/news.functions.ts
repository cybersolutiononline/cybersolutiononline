import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { publishedNews, publicNewsClient } from './news.server';
import { allowedFeedUrl, parseFeed } from './news-utils';
export const getNews = createServerFn({ method: 'GET' }).handler(() => publishedNews());
export const getPost = createServerFn({ method: 'GET' }).inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input)).handler(async ({ data }) => {
  const { data: post, error } = await publicNewsClient().from('news_posts').select('id,title,excerpt,body,category,author_name,source_url,created_at').eq('id', data.id).eq('published', true).maybeSingle();
  if (error) throw new Error('Post could not be loaded.'); return post;
});
export const getNewsAdmin = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: profile } = await context.supabase.from('profiles').select('*').eq('id', context.userId).single();
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!admin) return { admin: false, profile, posts: [], feeds: [] };
  const [posts, feeds] = await Promise.all([context.supabase.from('news_posts').select('*').order('created_at', { ascending: false }).limit(200), context.supabase.from('news_feeds').select('*').order('created_at')]);
  if (posts.error || feeds.error) throw new Error('The publishing area could not be loaded.');
  return { admin: true, profile, posts: posts.data ?? [], feeds: feeds.data ?? [] };
});
export const savePost = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ id: z.string().uuid().optional(), title: z.string().trim().min(1).max(200), excerpt: z.string().max(300), body: z.string().trim().min(1).max(50000), category: z.enum(['Company news', 'Technology', 'Offers']), published: z.boolean() }).parse(input)).handler(async ({ context, data }) => {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }); if (!admin) throw new Error('Publishing access is required.');
  const { data: profile } = await context.supabase.from('profiles').select('display_name').eq('id', context.userId).single();
  const { id, ...post } = data;
  const row = { ...post, author_name: profile?.display_name || 'Cybersolutiononline', updated_at: new Date().toISOString() };
  const result = id ? await context.supabase.from('news_posts').update(row).eq('id', id).select('id').single() : await context.supabase.from('news_posts').insert({ ...row, author_id: context.userId }).select('id').single();
  if (result.error) throw new Error('The post could not be saved.'); return result.data;
});
export const deletePost = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input)).handler(async ({ context, data }) => {
  const { error } = await context.supabase.from('news_posts').delete().eq('id', data.id); if (error) throw new Error('The post could not be deleted.'); return { ok: true };
});
export const saveProfile = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ display_name: z.string().trim().min(1).max(100), avatar_url: z.union([z.literal(''), z.string().url().startsWith('https://')]) }).parse(input)).handler(async ({ context, data }) => {
  const { error } = await context.supabase.from('profiles').update(data).eq('id', context.userId); if (error) throw new Error('Profile could not be saved.'); return { ok: true };
});
export const importFeed = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => z.object({ name: z.string().trim().min(1).max(100), url: z.string().url() }).parse(input)).handler(async ({ context, data }) => {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }); if (!admin) throw new Error('Publishing access is required.');
  const url = allowedFeedUrl(data.url);
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000), headers: { Accept: 'application/rss+xml, application/atom+xml, application/xml' } });
  if (!response.ok || Number(response.headers.get('content-length') ?? 0) > 2000000) throw new Error('The feed is unavailable or too large.');
  const reader = response.body?.getReader(); if (!reader) throw new Error('The feed is empty.');
  let total = 0; const chunks: Uint8Array[] = [];
  while (true) { const chunk = await reader.read(); if (chunk.done) break; total += chunk.value.length; if (total > 2000000) { await reader.cancel(); throw new Error('The feed is too large.'); } chunks.push(chunk.value); }
  const bytes = new Uint8Array(total); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  const entries = parseFeed(new TextDecoder().decode(bytes));
  const { data: feed, error: feedError } = await context.supabase.from('news_feeds').upsert({ ...data, last_synced_at: new Date().toISOString() }, { onConflict: 'url' }).select('id').single();
  if (feedError || !feed) throw new Error('The source could not be saved.');
  const { data: existing, error: existingError } = await context.supabase.from('news_posts').select('source_url').eq('feed_id', feed.id); if (existingError) throw new Error('The imported posts could not be checked.');
  const known = new Set(existing?.map(post => post.source_url)); const unique = entries.filter(entry => { if (known.has(entry.source_url)) return false; known.add(entry.source_url); return true; });
  if (unique.length) { const { error } = await context.supabase.from('news_posts').insert(unique.map(entry => ({ ...entry, feed_id: feed.id, author_id: context.userId, author_name: data.name, category: 'Technology', published: false }))); if (error) throw new Error('Posts could not be imported.'); }
  return { count: unique.length };
});
