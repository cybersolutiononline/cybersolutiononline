import { queryOptions } from '@tanstack/react-query';
import { getNews, getPost, getNewsAdmin } from './news.functions';
export const newsQuery = queryOptions({ queryKey: ['news'], queryFn: () => getNews() });
export const postQuery = (id: string) => queryOptions({ queryKey: ['news', id], queryFn: () => getPost({ data: { id } }) });
export const adminQuery = queryOptions({ queryKey: ['news-admin'], queryFn: () => getNewsAdmin() });
