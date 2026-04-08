import { motion } from 'framer-motion';
import CylinderSection from './CylinderSection';
import GlowText from './GlowText';
import { useLanguage } from '../lib/LanguageContext';
import { Rocket, Monitor, Gauge, MessageCircle } from 'lucide-react';

const icons = [Rocket, Gauge, Monitor, MessageCircle];

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <CylinderSection index={2}>
      <section id="why-us" style={{ padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,3rem)', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 30, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
          {t.whyUs.label}
        </div>

        <div className="why-us-grid" style={{ display: 'grid', gap: '3rem', alignItems: 'center' }}>
          <div>
            <GlowText as="h2" color="var(--accent)">
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,4vw,4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', display: 'block' }}>
                {t.whyUs.heading1}
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,4vw,4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', display: 'block' }}>
                <em style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontStyle: 'italic' }}>
                  {t.whyUs.heading2}
                </em>
              </span>
            </GlowText>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ duration: 0.8, delay: 0.3 }}
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.875rem,2vw,1rem)', color: 'var(--muted)', lineHeight: 1.8, marginTop: '1.5rem', maxWidth: 420 }}>
              {t.whyUs.body}
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {t.whyUs.items.map((r, i) => {
              const Icon = icons[i];
              return (
                <motion.div key={r.title}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }} transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{ padding: 'clamp(1rem,2.5vw,1.5rem)', background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(123,110,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={15} color="var(--accent)" />
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.1rem,2.5vw,1.5rem)', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                      {r.stat}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(0.8rem,1.5vw,0.9rem)', color: 'var(--text)', marginBottom: '0.4rem' }}>{r.title}</h3>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '0.75rem', color: 'var(--muted)', lineHeight: 1.6 }}>{r.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <style>{`
          .why-us-grid { grid-template-columns: 1fr; }
          @media (min-width: 768px) { .why-us-grid { grid-template-columns: 1fr 1fr; gap: 5rem !important; } }
        `}</style>
      </section>
    </CylinderSection>
  );
}
