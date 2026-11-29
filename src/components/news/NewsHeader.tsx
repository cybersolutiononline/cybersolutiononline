import { Link } from '@tanstack/react-router';
import { Rss, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/cs-logo.jpg.asset.json';
import { useAuthorIdentity } from './AuthContext';
export function NewsHeader() {
  const signedIn = useAuthorIdentity();
  return <header className="sticky top-0 z-30 glass-strong border-b border-border"><div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-3 flex-wrap"><Link to="/" className="flex items-center gap-3 min-w-0"><img src={logo.url} alt="Cybersolutiononline logo" className="h-10 w-10 object-contain rounded-md"/><span className="font-display font-semibold text-sm sm:text-base">Cybersolutiononline Eshop Ltd</span></Link><nav className="flex flex-wrap gap-2 items-center [&_a]:min-h-11"><Button asChild variant="ghost"><Link to="/"><ArrowLeft/>Home</Link></Button><Button asChild variant="ghost"><Link to="/news">News</Link></Button><Button asChild variant="outline"><a href="/api/public/rss" title="Subscribe to RSS"><Rss/>RSS</a></Button><Button asChild><Link to={signedIn ? '/news-admin' : '/auth'}>{signedIn ? 'Manage news' : 'Author login'}</Link></Button></nav></div></header>;
}
