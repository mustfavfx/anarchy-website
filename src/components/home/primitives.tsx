import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

/** Fades content up once when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial section heading: numbered eyebrow, a sans headline with one
 * serif-italic accent phrase, and an optional supporting line.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  body,
  align = 'start',
}: {
  readonly index?: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly accent?: string;
  readonly body?: string;
  readonly align?: 'start' | 'center';
}) {
  const { lang } = useLanguage();
  const centered = align === 'center';
  return (
    <Reveal className={centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}>
      <div
        className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500 mb-5 ${
          centered ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-anarchy-red">{index}</span>}
        {index && <span className="h-px w-8 bg-white/15" />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-[34px] leading-[1.05] sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] text-white">
        {title}
        {accent && (
          <>
            {' '}
            <span
              className={
                lang === 'ar'
                  ? 'text-anarchy-red'
                  : 'font-display italic font-normal tracking-[-0.01em] text-anarchy-red'
              }
            >
              {accent}
            </span>
          </>
        )}
      </h2>
      {body && (
        <p className={`mt-5 text-base sm:text-lg leading-relaxed text-gray-400 ${centered ? 'mx-auto' : ''} max-w-2xl`}>
          {body}
        </p>
      )}
    </Reveal>
  );
}

/** Framed product screenshot (the captures already include the app's own title bar). */
export function AppFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
}: {
  readonly src: string;
  readonly alt: string;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly eager?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`block w-full ${imgClassName}`}
      />
    </div>
  );
}
