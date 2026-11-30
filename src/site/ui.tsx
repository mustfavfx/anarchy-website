import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export const EASE = [0.22, 1, 0.36, 1] as const;

export type Lang = 'en' | 'ar';
export type Copy<T> = Record<Lang, T>;

/** Picks the copy for the active language. */
export function useCopy<T>(copy: Copy<T>): T {
  const { lang } = useLanguage();
  return copy[lang];
}

/** The four vertical guide lines drawn behind a section. */
export function Guides({ dark = false }: { readonly dark?: boolean }) {
  return (
    <div className={`guides ${dark ? 'dark' : ''}`} aria-hidden="true">
      <div className="frame">
        <i />
      </div>
    </div>
  );
}

/** Text that rolls to a second copy of itself when its `.roll-host` parent is hovered. */
export function Roll({ children }: { readonly children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/**
 * Section label: a red chip and "[ AN® — NAME / other-language name ]".
 * The second name is always in the other language, as a quiet echo.
 */
export function Eyebrow({
  en,
  ar,
  dark = false,
}: {
  readonly en: string;
  readonly ar: string;
  readonly dark?: boolean;
}) {
  const { lang } = useLanguage();
  const main = lang === 'ar' ? ar : en;
  const echo = lang === 'ar' ? en : ar;
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.08em] ${
        dark ? 'text-white' : 'text-[color:var(--ink)]'
      }`}
    >
      <span className="tag-chip" />
      <span className="flex items-center gap-1.5">
        <span className="opacity-40">[</span>
        <span dir="ltr">AN®</span>
        <span className="opacity-40">—</span>
        <span>{main}</span>
        <span className="opacity-40">/</span>
        <span className={dark ? 'text-white/40' : 'text-black/35'}>{echo}</span>
        <span className="opacity-40">]</span>
      </span>
    </div>
  );
}

/** Fades and lifts content in once when it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly y?: number;
  readonly className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose words rise out of a clipped line one after another. */
export function SplitTitle({
  text,
  className = '',
  delay = 0,
}: {
  readonly text: string;
  readonly className?: string;
  readonly delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const lines = text.split('\n');
  let index = 0;
  return (
    <h2 ref={ref} className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(' ').map((word, wi) => {
            const i = index++;
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%' }}
                  animate={inView ? { y: '0%' } : undefined}
                  transition={{ duration: 0.9, delay: delay + i * 0.05, ease: EASE }}
                >
                  {word}
                  {wi < line.split(' ').length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </h2>
  );
}

/**
 * A number whose digits roll into place like an odometer when it scrolls in.
 * Non-digit characters (commas, %, +, $) are shown as they are.
 */
export function RollingNumber({
  value,
  className = '',
  delay = 0,
}: {
  readonly value: string;
  readonly className?: string;
  readonly delay?: number;
}) {
  const chars = value.split('');
  return (
    <span className={`inline-flex overflow-hidden leading-none ${className}`} dir="ltr" aria-label={value}>
      {chars.map((ch, i) => {
        const digit = Number.parseInt(ch, 10);
        if (Number.isNaN(digit)) {
          return (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          );
        }
        return (
          <span key={i} className="relative inline-block h-[1em] overflow-hidden" aria-hidden="true">
            <span className="invisible">0</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col"
              initial={{ y: '0%' }}
              whileInView={{ y: `-${(digit + 10) * 5}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n} className="block h-[1em] text-center">
                  {n % 10}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/** Smooth-scrolls to a section id. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // Long smooth scrolls can land short while lazy media and sticky sections settle;
  // when the scroll ends, snap the last few pixels onto the section.
  let done = false;
  const settle = () => {
    if (done) return;
    done = true;
    const off = el.getBoundingClientRect().top;
    if (Math.abs(off) > 4) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  window.addEventListener('scrollend', settle, { once: true });
  window.setTimeout(settle, 2600);
}

/**
 * Goes to a home-page section from anywhere: scrolls if already on the home
 * page, otherwise navigates home and lets the home page scroll once mounted.
 */
export function useGoToSection() {
  const location = useLocation();
  const navigate = useNavigate();
  return (id: string) => {
    if (location.pathname === '/') scrollToId(id);
    else navigate('/', { state: { scrollTo: id } });
  };
}

export const LINKS = {
  download: '/api/download',
  instagram: 'https://www.instagram.com/anarchy.lat/',
  telegram: 'https://t.me/anarchyforarchitecture',
  email: 'anarchy.lat@gmail.com',
};

/** True at tablet width and up (768px), where parallax and other large motion is used. */
export function useIsDesktop() {
  const query = '(min-width: 768px)';
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return match;
}
