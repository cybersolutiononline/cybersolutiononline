import { createFileRoute } from '@tanstack/react-router';
import { useEffect,useState,type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { newsHead } from '@/lib/news-utils';
import { NewsHeader } from '@/components/news/NewsHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export const Route = createFileRoute('/reset-password')({head:()=>newsHead('Reset password','Set a new password for your Cybersolutiononline author account.'),component:Reset});
function Reset(){const [recovery,setRecovery]=useState(false);const [password,setPassword]=useState('');const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);useEffect(()=>{setRecovery(window.location.hash.includes('type=recovery')||window.location.search.includes('type=recovery'));},[]);async function submit(e:FormEvent){e.preventDefault();setBusy(true);const {error}=await supabase.auth.updateUser({password});setMessage(error?error.message:'Password updated. You can now sign in.');setBusy(false);}return <><NewsHeader/><main className="max-w-md mx-auto px-4 py-16"><h1 className="text-3xl font-bold mb-8">New password</h1>{recovery?<form onSubmit={submit}><Input aria-label="New password" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/><Button className="mt-5" disabled={busy}>Update password</Button></form>:<p className="text-muted-foreground">Open the password reset link from your email to continue.</p>}{message&&<p role="status" className="mt-5">{message}</p>}</main></>;}
