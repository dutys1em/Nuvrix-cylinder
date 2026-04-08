import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function GlowText({ children, as = 'h2', className = '', color = 'var(--accent)', delay = 0 }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  const glowIntensity = useTransform(smooth, [0, 0.5, 1], [0, 1, 0.6]);
  const reflectionOpacity = useTransform(smooth, [0, 0.4, 1], [0, 0.5, 0.1]);

  const Tag = as;

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: '-10%' }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Main text with dynamic glow */}
        <motion.div
          style={{
            filter: useTransform(
              glowIntensity,
              v => `drop-shadow(0 0 ${v * 30}px ${color}) drop-shadow(0 0 ${v * 60}px ${color})`
            ),
          }}
        >
          <Tag className={className}>{children}</Tag>
        </motion.div>

        {/* Reflection below */}
        <motion.div
          aria-hidden
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            height: '60%',
            transform: 'scaleY(-1)',
            opacity: reflectionOpacity,
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%)',
            pointerEvents: 'none',
            filter: `blur(2px)`,
          }}
        >
          <Tag className={className}>{children}</Tag>
        </motion.div>
      </motion.div>
    </div>
  );
}
