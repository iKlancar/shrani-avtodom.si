'use client';
import { useEffect, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || href.length < 2 || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header className={'nav' + (scrolled ? ' is-scrolled' : '')} id="nav">
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" aria-label="shrani-avtodom.si" onClick={onAnchorClick}>
          <span className="nav__brand-mark" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M3 17V9a2 2 0 0 1 2-2h11l5 5v5H3z" />
              <circle cx="7" cy="17" r="2" />
              <circle cx="17" cy="17" r="2" />
            </svg>
          </span>
          <span>shrani-avtodom<span className="nav__brand-tld">.si</span></span>
        </a>
        <nav className="nav__links" aria-label="Glavna navigacija">
          <a className="nav__link" href="#prednosti" onClick={onAnchorClick}>Prednosti</a>
          <a className="nav__link" href="#galerija" onClick={onAnchorClick}>Galerija</a>
          <a className="nav__link" href="#cenik" onClick={onAnchorClick}>Cenik</a>
          <a className="nav__link" href="#lokacija" onClick={onAnchorClick}>Lokacija</a>
          <a className="nav__link" href="#faq" onClick={onAnchorClick}>FAQ</a>
          <a className="btn btn--primary nav__cta" href="#kontakt" onClick={onAnchorClick}>
            Rezerviraj prostor
            <span className="btn__arrow" aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
