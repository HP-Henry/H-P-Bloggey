'use client';
import { FormEvent, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const themes = [
  ['H/P Original','#c5f267','#21251f','#f6f7f2'],['Ocean','#63c7d4','#102f3a','#eff9fa'],['Sunset','#ff9b74','#3c2030','#fff5ef'],['Lavender','#b9a2f4','#302648','#f7f4ff'],['Rose','#f28caf','#472536','#fff4f7'],['Citrus','#d2e84c','#303516','#fbfce9'],['Forest','#8cc99a','#19372a','#f1f8f2'],['Midnight','#7da8ff','#101b32','#edf2ff'],['Coral Reef','#ff806d','#302528','#fff3f0'],['Arctic','#9bd8f2','#193344','#f1faff'],['Amethyst','#d0a2e8','#382445','#fbf3ff'],['Meadow','#b6d96a','#28351c','#f7faef'],['Monochrome','#bcbcbc','#202020','#f5f5f5'],['Coffee','#d6a77a','#38291f','#faf4ed'],['Mint','#7ce0bb','#17372f','#effbf6'],['Berry','#e77ec2','#3e1e3a','#fff1fb'],['Golden Hour','#f3c45d','#3b2b13','#fff9e9'],['Blueberry','#8a9cf5','#25284c','#f2f3ff'],['Terracotta','#dc9276','#40271f','#fff5ef'],['Sky','#77b9f5','#1d3046','#f1f8ff']
] as const;

type User = { id: string; email?: string; email_confirmed_at?: string | null; app_metadata?: Record<string, unknown> };
export default function Home() {
  const [user,setUser]=useState<User|null>(null),[mode,setMode]=useState<'login'|'signup'>('login'),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[theme,setTheme]=useState('H/P Original');
  useEffect(()=>{
    const saved=localStorage.getItem('hp-bloggey-theme')||'H/P Original';setTheme(saved);applyTheme(saved);
    try { const client=supabase(); client.auth.getUser().then(({data})=>setUser(data.user as User|null)); const {data:{subscription}}=client.auth.onAuthStateChange((_event,session)=>setUser(session?.user as User|null));return ()=>subscription.unsubscribe(); }
    catch(e){setMessage((e as Error).message)}
  },[]);
  function applyTheme(name:string){const t=themes.find(x=>x[0]===name)||themes[0];document.documentElement.style.setProperty('--accent',t[1]);document.documentElement.style.setProperty('--ink',t[2]);document.documentElement.style.setProperty('--paper',t[3]);}
  async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMessage('');try{
    const client=supabase();
    if(mode==='signup'){
      const form=new FormData(e.currentTarget);if(form.get('website_url'))throw new Error('Unable to verify this sign-up.');
      const token=String(form.get('cf-turnstile-response')||'');if(!token)throw new Error('Complete the bot check first.');
      const check=await fetch('/api/verify-captcha',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token})});const verified=await check.json();if(!check.ok||!verified.success)throw new Error('Bot check failed. Please try again.');
      const {error}=await client.auth.signUp({email,password,options:{emailRedirectTo:`${location.origin}/`}});if(error)throw error;setMessage('Check your email for a verification link before signing in.');
    } else {const {error}=await client.auth.signInWithPassword({email,password});if(error)throw error;setMessage('Signed in successfully.');}
  }catch(err){setMessage((err as Error).message)}finally{setBusy(false)}}
  async function logout(){await supabase().auth.signOut();setUser(null);setMessage('You are signed out.');}
  const admin=user?.app_metadata?.role==='admin';
  return <main className="shell"><header className="top"><a className="brand" href="/">H/P <span>Bloggey</span></a><label className="theme">Colour scheme<select value={theme} onChange={e=>{setTheme(e.target.value);localStorage.setItem('hp-bloggey-theme',e.target.value);applyTheme(e.target.value)}}>{themes.map(t=><option key={t[0]}>{t[0]}</option>)}</select></label></header>
    <section className="hero"><p className="eyebrow">A place for every idea</p><h1>Read a little.<br/><em>Write a lot.</em></h1><p>Explore community stories, company updates, notes, and more — all in one place.</p></section>
    <section className="card"><p className="eyebrow">Your account</p>{user?<><h2>Welcome{user.email?`, ${user.email}`:''}</h2><p className="sub">{user.email_confirmed_at?'Your email is verified.':'Your email verification is pending.'}</p><div className="dash"><h3>Account dashboard</h3><p>Manage your H/P Bloggey account and email verification status here.</p><p>Role: {admin?'Administrator':'Member'}</p>{admin&&<p>Admin access is enabled. Management tools require server-side role policies to be configured.</p>}</div><button className="button secondary" onClick={logout}>Sign out</button></>:<><div className="switch"><button className={mode==='login'?'selected':''} onClick={()=>{setMode('login');setMessage('')}}>Sign in</button><button className={mode==='signup'?'selected':''} onClick={()=>{setMode('signup');setMessage('')}}>Create account</button></div><form onSubmit={submit}><label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" autoComplete={mode==='login'?'current-password':'new-password'} minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></label>{mode==='signup'&&<><label className="trap" aria-hidden="true">Leave empty<input name="website_url" tabIndex={-1} autoComplete="off"/></label><div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY||''} data-theme="light"/><p className="sub">Bot protection requires a Cloudflare Turnstile site key and server secret in Vercel.</p></> }<button className="button" disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button></form></>}{message&&<p className="message" role="status">{message}</p>}</section>
    <aside className="notice"><strong>About sample posts:</strong> Some stories and account names shown on the public site are generated by automated bots as illustrative sample content. They are not verified posts by real community members.</aside>
    <footer><a href="/terms.html">Terms &amp; Conditions</a><a href="/privacy.html">Privacy Policy</a><span>© H/P Bloggey</span></footer>
    <script async src="https://challenges.cloudflare.com/turnstile/v0/api.js" />
  </main>
}
