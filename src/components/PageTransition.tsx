import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PageTransitionProps {
  readonly children: ReactNode;
}

// Opacity + small slide only: blur/scale filters on a full-page element are
// expensive to paint and made the first screen appear late and smeared.
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ minHeight: '100vh' }}
    >
      {children}
    </motion.div>
  );
}
