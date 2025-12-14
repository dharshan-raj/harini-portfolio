import React, {useEffect, useState} from 'react';
import './Navbar.css';

export default function Navbar(){
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(()=>{
    const onScroll = ()=>{
      setScrolled(window.scrollY > 12);
      const sections = Array.from(document.querySelectorAll('section'));
      const current = sections.find(s => {
        const rect = s.getBoundingClientRect();
        return rect.top <= window.innerHeight*0.35 && rect.bottom > window.innerHeight*0.2;
      });
      setActive(current ? current.id : 'home');
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
    return ()=> window.removeEventListener('scroll', onScroll);
  },[]);

  const links = ['about','skills','education','projects','experience','contact'];
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    } catch (e){ return 'light' }
  });

  useEffect(()=>{
    const t = theme === 'dark' ? 'dark' : 'light';
    try { document.documentElement.setAttribute('data-theme', t); document.body.setAttribute('data-theme', t); localStorage.setItem('theme', t); } catch(e){}
  },[theme]);

  function toggleTheme(){ setTheme(prev => prev === 'dark' ? 'light' : 'dark'); }

  return (
    <nav className={`nav ${scrolled? 'nav-scrolled' : ''}`} aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#home" className="brand">Harini R</a>
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={()=>setOpen(v=>!v)}>
          <span className="burger" />
        </button>
        <div id="nav-links" className={`nav-links ${open? 'open' : ''}`}>
          {links.map(k=> (
            <a key={k} href={`#${k}`} className={active===k? 'active' : ''} onClick={()=>setOpen(false)}>{k.charAt(0).toUpperCase()+k.slice(1)}</a>
          ))}
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
            <span className={`icon ${theme==='dark'? 'moon' : 'sun'}`}>{theme==='dark' ? '🌙' : '☀️'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
