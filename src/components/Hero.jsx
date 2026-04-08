import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../lib/LanguageContext';
import GlowText from './GlowText';

export default function Hero() {
  const { t } = useLanguage();
  const [wordIndex, setWordIndex] = useState(0);
  const ref = useRef(null);
  const words = t.hero.words;

  useEffect(() => {
    setWordIndex(0);
    const interval = setInterval(() => setWordIndex(i => (i + 1) % words.length), 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(7rem,12vw,10rem) clamp(1.5rem,4vw,3rem) 4rem', position: 'relative', overflow: 'hidden' }}>
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ duration: 8, repeat: Infinity }}
        style={{ position: 'absolute', top: '20%', left: '15%', width: 'clamp(200px,40vw,500px)', height: 'clamp(200px,40vw,500px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(123,110,246,0.15) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(20px)' }} />
      <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        style={{ position: 'absolute', bottom: '20%', right: '10%', width: 'clamp(150px,30vw,400px)', height: 'clamp(150px,30vw,400px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,132,252,0.12) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(20px)' }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />

      <motion.div style={{ y: heroY, opacity: heroOpacity, position: 'relative', zIndex: 10, maxWidth: 1000, width: '100%' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.3em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 30, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
          {t.hero.label}
        </motion.div>

        <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
          <motion.div initial={{ y: 100 }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.8rem, 9vw, 9rem)', lineHeight: 0.95, letterSpacing: '-0.04em', color: 'var(--text)' }}>
              {t.lang === 'de' ? 'WIR BAUEN' : 'WE BUILD'}
            </h1>
          </motion.div>
        </div>

        <div style={{ overflow: 'hidden', marginBottom: '1.5rem', height: 'clamp(3.2rem, 10vw, 10rem)', display: 'flex', alignItems: 'center' }}>
          <motion.div key={`${wordIndex}-${words[wordIndex]}`}
            initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(2.8rem, 9vw, 9rem)', lineHeight: 0.95, letterSpacing: '-0.02em', background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: 'drop-shadow(0 0 30px rgba(123,110,246,0.4))' }}>
            {words[wordIndex]}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.9rem, 2vw, 1rem)', color: 'var(--muted)', maxWidth: 460, lineHeight: 1.8, fontWeight: 400 }}>
            {t.hero.body}
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#contact" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.9rem 2rem', borderRadius: 100, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white', boxShadow: '0 0 40px rgba(123,110,246,0.3)', transition: 'all 0.3s', display: 'inline-block' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 60px rgba(123,110,246,0.5)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 40px rgba(123,110,246,0.3)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >{t.hero.cta1}</a>
            <a href="#work" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.9rem 2rem', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text)', transition: 'all 0.3s', display: 'inline-block' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(123,110,246,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >{t.hero.cta2}</a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase' }}>{t.hero.scroll}</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
      </motion.div>
    </section>
  );
}
