import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { postQuery } from '@/lib/news.queries';
import { newsHead } from '@/lib/news-utils';
import { NewsHeader } from '@/components/news/NewsHeader';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/news_/$id')({ loader: async ({ context, params }) => { const post = await context.queryClient.ensureQueryData(postQuery(params.id)); if (!post) throw notFound(); return post; }, head: ({ loaderData }) => newsHead(loaderData?.title ?? 'Update unavailable', loaderData?.excerpt ?? 'News and updates from Cybersolutiononline Eshop Ltd.'), component: Post });
function Post() { const { id } = Route.useParams(); const { data: post } = useSuspenseQuery(postQuery(id)); if (!post) return null; return <><NewsHeader/><main className="max-w-3xl mx-auto px-4 py-16"><Button asChild variant="ghost"><Link to="/news">← All updates</Link></Button><p className="text-accent mt-10">{post.category}</p><h1 className="text-3xl sm:text-5xl font-bold mt-4 break-words">{post.title}</h1><p className="text-muted-foreground my-6">{post.author_name} · {new Date(post.created_at).toLocaleDateString('en-GB')}</p><div className="border-t border-border pt-8 whitespace-pre-wrap leading-8 break-words">{post.body}</div>{post.source_url && <Button asChild variant="outline" className="mt-10"><a href={post.source_url} target="_blank" rel="noopener noreferrer">Read original article ↗</a></Button>}</main></>; }
