'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
const panels = [{id:'global',label:'Global',mark:'◎'},{id:'feux',label:'Fires',mark:'▲'},{id:'pandemic',label:'Pandemic',mark:'✳'},{id:'war',label:'War',mark:'◇'},{id:'parlement',label:'Parliament',mark:'✦'}];
export default function PlatformNav() {
  const pathname=usePathname(); const router=useRouter();
  const active=pathname==='/'?'global':pathname.split('/')[1];
  return <nav className="omni-nav" aria-label="Control panels">
    <Link className="omni-wordmark" href="/">OMNI<span>Observatory</span></Link>
    <div className="omni-nav-tabs">{panels.map(p=><Link key={p.id} href={p.id==='global'?'/':`/${p.id}`} aria-current={active===p.id?'page':undefined} data-panel={p.id} onClick={e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      try { const saved=sessionStorage.getItem(`omni-url-${p.id}`); if(saved && saved.startsWith((p.id==='global'?'/':`/${p.id}`)+'?')) { e.preventDefault(); router.push(saved); } } catch {}
    }}><span aria-hidden="true">{p.mark}</span>{p.label}</Link>)}
      {/* Page statique hors routeur Next (public/humidite) : lien plein, pas de navigation client. */}
      <a href="/humidite" data-panel="humidite"><span aria-hidden="true">◈</span>Humidity</a></div>
  </nav>;
}
