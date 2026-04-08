import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.work, href: '#work' },
    { label: t.nav.whyUs, href: '#why-us' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1rem 2rem',
          background: scrolled ? 'rgba(6,6,8,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <a href="#" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', color: 'var(--text)' }}>
          NUVRIX<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="nav-desktop">
          {links.map(l => (
            <a key={l.label} href={l.href}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'var(--muted)', transition: 'color 0.3s', textTransform: 'uppercase' }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >{l.label}</a>
          ))}
          <button
            onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
            style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '0.4rem 0.9rem', borderRadius: 100,
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'var(--muted)', background: 'transparent',
              cursor: 'pointer', transition: 'all 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(123,110,246,0.5)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'var(--muted)'; }}
          >
            {lang === 'en' ? 'DE' : 'EN'}
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              width: 34, height: 34, borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'transparent', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.9rem', transition: 'all 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(123,110,246,0.5)'; e.currentTarget.style.background = 'rgba(123,110,246,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.background = 'transparent'; }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a href="#contact" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 500,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            padding: '0.6rem 1.3rem', borderRadius: 100,
            border: '1px solid rgba(123,110,246,0.4)',
            color: 'var(--accent)', transition: 'all 0.3s',
            background: 'rgba(123,110,246,0.06)',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(123,110,246,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(123,110,246,0.06)'; }}
          >{t.nav.cta}</a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="nav-mobile-controls">
          <button
            onClick={toggle}
            style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid rgba(123,110,246,0.4)', background: 'rgba(123,110,246,0.06)', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >{theme === 'dark' ? '☀️' : '🌙'}</button>
          <button
            onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.35rem 0.7rem', borderRadius: 100, border: '1px solid rgba(123,110,246,0.4)', color: 'var(--accent)', background: 'rgba(123,110,246,0.06)', cursor: 'pointer' }}
          >{lang === 'en' ? 'DE' : 'EN'}</button>
          <button
            onClick={() => setOpen(!open)}
            style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1.3rem', padding: '0.25rem', lineHeight: 1 }}
          >{open ? '✕' : '☰'}</button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 400,
              background: 'rgba(6,6,8,0.98)', backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '2rem',
            }}
          >
            {links.map((l, i) => (
              <motion.a key={l.label} href={l.href} onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2.2rem', color: 'var(--text)', letterSpacing: '-0.02em' }}
              >{l.label}</motion.a>
            ))}
            <motion.a href="#contact" onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              style={{ marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '1rem 2.5rem', borderRadius: 100, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white' }}
            >{t.nav.cta}</motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-desktop { display: flex !important; }
        .nav-mobile-controls { display: none !important; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-controls { display: flex !important; }
        }
      `}</style>
    </>
  );
}
