import { motion } from 'framer-motion';
import CylinderSection from './CylinderSection';
import GlowText from './GlowText';
import { useLanguage } from '../lib/LanguageContext';
import { Palette, ShoppingCart, Search, Smartphone, Code, Zap } from 'lucide-react';

const icons = [Palette, ShoppingCart, Search, Smartphone, Code, Zap];

export default function Services() {
  const { t } = useLanguage();

  return (
    <CylinderSection index={0}>
      <section id="services" style={{ padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,3rem)', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 30, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
          {t.services.label}
        </div>

        <GlowText as="h2" color="var(--accent)">
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,5vw,4.5rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', display: 'block' }}>
            {t.services.heading1}{' '}
            <em style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontStyle: 'italic' }}>
              {t.services.heading2}
            </em>
          </span>
        </GlowText>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ duration: 0.8, delay: 0.3 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.875rem,2vw,1rem)', color: 'var(--muted)', maxWidth: 480, lineHeight: 1.8, margin: '1.5rem 0 3rem' }}>
          {t.services.body}
        </motion.p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.25rem' }}>
          {t.services.items.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: '-5%' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, padding: 'clamp(1.25rem,3vw,2rem)', cursor: 'default', transition: 'border-color 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(123,110,246,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(123,110,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Icon size={20} color="var(--accent)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(0.95rem,2vw,1.05rem)', color: 'var(--text)', marginBottom: '0.6rem' }}>{s.title}</h3>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </CylinderSection>
  );
}
