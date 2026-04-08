import { useState } from 'react';
import { motion } from 'framer-motion';
import CylinderSection from './CylinderSection';
import GlowText from './GlowText';
import { useLanguage } from '../lib/LanguageContext';
import { Send, Github, Mail, Linkedin } from 'lucide-react';

const SUPABASE_URL = 'https://oqtfalbejprvrdldusrz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xdGZhbGJlanBydnJkbGR1c3J6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2NjcwNjksImV4cCI6MjA5MTI0MzA2OX0.9r0-uSPSZpvbZzFkTUCFhNPdK4Tji4wUW3FEGC-RF4M';

async function submitToSupabase(name, email, message) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Heartshub`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Prefer': 'return=minimal',
    },
    body: JSON.stringify({ name, email, message, status: 'new' }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }
}

export function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', details: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitToSupabase(form.name, form.email, form.details);
      setStatus('success');
      setForm({ name: '', email: '', details: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputStyle = {
    width: '100%', background: 'transparent', border: 'none',
    borderBottom: '1px solid var(--border)', padding: '0.75rem 0',
    color: 'var(--text)', fontFamily: 'var(--font-display)', fontSize: '0.9rem',
    outline: 'none', transition: 'border-color 0.3s',
  };

  return (
    <CylinderSection index={3}>
      <section id="contact" style={{ padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,3rem)', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent2)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ width: 30, height: 1, background: 'var(--accent2)', display: 'inline-block' }} />
          {t.contact.label}
        </div>

        <div className="contact-grid" style={{ display: 'grid', gap: '3rem', alignItems: 'start' }}>
          {/* Left */}
          <div>
            <GlowText as="h2" color="var(--accent2)">
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,4vw,4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', display: 'block' }}>{t.contact.heading1}</span>
              <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(2rem,4vw,4rem)', lineHeight: 1.05, display: 'block', background: 'linear-gradient(135deg, var(--accent2), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{t.contact.heading2}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,4vw,4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', display: 'block' }}>{t.contact.heading3}</span>
            </GlowText>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ duration: 0.8, delay: 0.3 }}
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.875rem,2vw,1rem)', color: 'var(--muted)', lineHeight: 1.8, marginTop: '1.5rem', maxWidth: 380 }}>
              {t.contact.body}
            </motion.p>

            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ duration: 0.8, delay: 0.5 }}
              style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                {t.contact.status}
              </div>

              {/* Contact links */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <a href="mailto:sami.tarmzami@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)', transition: 'color 0.3s', textDecoration: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                >
                  <Mail size={14} />
                  sami.tarmzami@gmail.com
                </a>
                <a href="https://github.com/dutys1em" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)', transition: 'color 0.3s', textDecoration: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                >
                  <Github size={14} />
                  dutys1em
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.form onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }} transition={{ duration: 0.7, delay: 0.2 }}
            style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 24, padding: 'clamp(1.5rem,4vw,2.5rem)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            {[
              { key: 'name', label: t.contact.labelName, placeholder: t.contact.placeholderName, type: 'text' },
              { key: 'email', label: t.contact.labelEmail, placeholder: t.contact.placeholderEmail, type: 'email' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: '0.6rem' }}>{f.label}</label>
                <input
                  type={f.type} value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  required placeholder={f.placeholder}
                  disabled={status === 'loading' || status === 'success'}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(123,110,246,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
            ))}

            <div>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: '0.6rem' }}>{t.contact.labelDetails}</label>
              <textarea
                rows={4} value={form.details}
                onChange={e => setForm({ ...form, details: e.target.value })}
                required placeholder={t.contact.placeholderDetails}
                disabled={status === 'loading' || status === 'success'}
                style={{ ...inputStyle, resize: 'none' }}
                onFocus={e => e.target.style.borderColor = 'rgba(123,110,246,0.5)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            <button type="submit"
              disabled={status === 'loading' || status === 'success'}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                padding: '1rem', borderRadius: 100, border: 'none', cursor: status === 'loading' ? 'wait' : 'pointer',
                fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase',
                background: status === 'success'
                  ? 'rgba(100,220,140,0.15)'
                  : status === 'error'
                  ? 'rgba(220,80,80,0.15)'
                  : 'linear-gradient(135deg, var(--accent), var(--accent2))',
                color: status === 'success' ? '#64dc8c' : status === 'error' ? '#dc5050' : 'white',
                transition: 'all 0.3s',
                boxShadow: status === 'idle' ? '0 0 30px rgba(123,110,246,0.2)' : 'none',
                opacity: status === 'loading' ? 0.7 : 1,
              }}
            >
              {status === 'loading' && (
                <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              )}
              {status === 'success' && `✓ ${t.contact.success.split('!')[0]}!`}
              {status === 'error' && '✗ Something went wrong — try again'}
              {status === 'idle' && <><span>{t.contact.submit}</span><Send size={14} /></>}
            </button>
          </motion.form>
        </div>

        <style>{`
          .contact-grid { grid-template-columns: 1fr; }
          @media (min-width: 768px) { .contact-grid { grid-template-columns: 1fr 1fr; gap: 5rem !important; } }
          @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </section>
    </CylinderSection>
  );
}

export function Footer() {
  const { t } = useLanguage();

  const socials = [
    { label: 'GitHub', href: 'https://github.com/dutys1em', icon: Github },
    { label: 'LinkedIn', href: '#', icon: Linkedin },
    { label: 'Email', href: 'mailto:sami.tarmzami@gmail.com', icon: Mail },
  ];

  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: 'clamp(2rem,5vw,4rem) clamp(1.5rem,4vw,3rem)', maxWidth: 1100, margin: '0 auto' }}>
      <div className="footer-grid" style={{ display: 'grid', gap: '2.5rem', marginBottom: '2.5rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
            NUVRIX<span style={{ color: 'var(--accent)' }}>.</span>
          </div>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7, maxWidth: 260 }}>{t.footer.tagline}</p>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>{t.footer.connect}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {socials.map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'rgba(240,238,248,0.5)', transition: 'color 0.3s', textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,238,248,0.5)'}
              >
                <s.icon size={14} />
                {s.label === 'Email' ? 'sami.tarmzami@gmail.com' : s.label === 'GitHub' ? 'github.com/dutys1em' : 'LinkedIn'}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>{t.footer.contact}</div>
          <a href="mailto:sami.tarmzami@gmail.com"
            style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'rgba(240,238,248,0.5)', display: 'block', marginBottom: '0.5rem', transition: 'color 0.3s', textDecoration: 'none' }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'rgba(240,238,248,0.5)'}
          >sami.tarmzami@gmail.com</a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
            {t.footer.availability}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)' }}>© {new Date().getFullYear()} Nuvrix. {t.footer.copy}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)' }}>{t.footer.crafted}</span>
      </div>

      <style>{`
        .footer-grid { grid-template-columns: 1fr; }
        @media (min-width: 640px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr 1fr; } }
      `}</style>
    </footer>
  );
}
