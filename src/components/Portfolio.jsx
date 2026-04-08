import { useState } from 'react';
import { motion } from 'framer-motion';
import CylinderSection from './CylinderSection';
import GlowText from './GlowText';
import { useLanguage } from '../lib/LanguageContext';

function ProjectCard({ index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        borderRadius: 24, overflow: 'hidden',
        border: `1px solid ${hovered ? 'rgba(123,110,246,0.3)' : 'var(--border)'}`,
        background: 'var(--card)',
        aspectRatio: '4/3',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '0.75rem',
        cursor: 'default',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: hovered ? '0 20px 60px rgba(123,110,246,0.08)' : 'none',
      }}
    >
      <motion.div
        animate={{ opacity: hovered ? 1 : 0.4 }}
        transition={{ duration: 0.3 }}
        style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', animation: 'pulse 2s infinite' }}
      />
      <motion.span
        animate={{ opacity: hovered ? 1 : 0.4, letterSpacing: hovered ? '0.2em' : '0.15em' }}
        transition={{ duration: 0.3 }}
        style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--muted)' }}
      >
        Coming Soon
      </motion.span>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
    </motion.div>
  );
}

export default function Portfolio() {
  const { t } = useLanguage();

  return (
    <CylinderSection index={1}>
      <section id="work" style={{ padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,3rem)', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent2)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 30, height: 1, background: 'var(--accent2)', display: 'inline-block' }} />
          {t.portfolio.label}
        </div>

        <GlowText as="h2" color="var(--accent2)">
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,5vw,4.5rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', display: 'block' }}>
            {t.portfolio.heading1}{' '}
            <em style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, background: 'linear-gradient(135deg, var(--accent2), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontStyle: 'italic' }}>{t.portfolio.heading2}</em>
            {' '}{t.portfolio.heading3}
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,5vw,4.5rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', display: 'block' }}>{t.portfolio.heading4}</span>
        </GlowText>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem', marginTop: '3rem' }}>
          {[0, 1, 2].map((i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }} transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <ProjectCard index={i} />
            </motion.div>
          ))}
        </div>
      </section>
    </CylinderSection>
  );
}
