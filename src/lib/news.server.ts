import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export function publicNewsClient() {
  const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('News service is unavailable.');
  return createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_')) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }); } } });
}
export async function publishedNews() {
  const { data, error } = await publicNewsClient().from('news_posts').select('id,title,excerpt,body,category,author_name,source_url,created_at').eq('published', true).order('created_at', { ascending: false }).limit(100);
  if (error) throw new Error('News could not be loaded. Please try again.');
  return data ?? [];
}
