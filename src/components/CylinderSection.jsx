import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function CylinderSection({ children, index = 0, className = '' }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.5 });

  // Cylinder sweep: comes from the "side" of the cylinder into center
  const rotateY = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [
    index % 2 === 0 ? 40 : -40,
    index % 2 === 0 ? 8 : -8,
    0,
    index % 2 === 0 ? -8 : 8,
    index % 2 === 0 ? -40 : 40,
  ]);

  const opacity = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [0, 1, 1, 1, 0]);
  const translateZ = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [-80, 0, 0, 0, -80]);
  const scale = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [0.92, 1, 1, 1, 0.92]);

  // Glow reflection intensity
  const glowOpacity = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [0, 0.8, 1, 0.8, 0]);

  return (
    <div ref={ref} className={`cylinder-section ${className}`} style={{ position: 'relative' }}>
      {/* Background glow reflection */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: index % 3 === 0
            ? 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(123,110,246,0.08) 0%, transparent 70%)'
            : index % 3 === 1
            ? 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(192,132,252,0.07) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(100,180,255,0.06) 0%, transparent 70%)',
          opacity: glowOpacity,
          pointerEvents: 'none',
        }}
      />

      <motion.div
        style={{
          rotateY,
          opacity,
          translateZ,
          scale,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
