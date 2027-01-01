import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Guides, LINKS, Roll, useCopy, useGoToSection } from './ui';

const copy = {
  en: {
    kicker: 'Ready when you are',
    title: 'Start your first\nrender today.',
    body: 'Free to download for Windows 10 and 11. Start with 20 free credits, once per computer.',
    download: 'Download for Windows',
    reqTitle: 'System',
    req: ['Windows 10 / 11, 64-bit', '8 GB RAM, 16 GB recommended', 'Internet for generation'],
    navigation: 'Navigation',
    nav: [
      { id: 'capabilities', label: 'Capabilities' },
      { id: 'moods', label: 'Moods' },
      { id: 'workflow', label: 'Workflow' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'faq', label: 'FAQ' },
    ],
    resources: 'Resources',
    docs: 'Documentation',
    changelog: 'Changelog',
    legal: 'Legal',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    disclaimer: 'Disclaimer',
    contact: 'Contact',
    script: 'for architects',
    rights: 'All rights reserved',
  },
  ar: {
    kicker: 'جاهزين متى ما تريد',
    title: 'ابدأ أول رندر\nإلك اليوم.',
    body: 'تحميل مجاني لويندوز 10 و 11. ابدأ بـ 20 كريدت مجاناً، مرة وحدة لكل كمبيوتر.',
    download: 'تحميل لويندوز',
    reqTitle: 'المتطلبات',
    req: ['ويندوز 10 / 11، 64 بت', '8 جيجا رام، ويفضّل 16', 'إنترنت وقت التوليد'],
    navigation: 'التنقل',
    nav: [
      { id: 'capabilities', label: 'القدرات' },
      { id: 'moods', label: 'الأجواء' },
      { id: 'workflow', label: 'طريقة العمل' },
      { id: 'pricing', label: 'الأسعار' },
      { id: 'faq', label: 'الأسئلة' },
    ],
    resources: 'المصادر',
    docs: 'الدليل',
    changelog: 'سجل التحديثات',
    legal: 'قانوني',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
    disclaimer: 'إخلاء المسؤولية',
    contact: 'تواصل',
    script: 'للمعماريين',
    rights: 'جميع الحقوق محفوظة',
  },
};

const colTitle = 'mb-5 text-[11px] font-bold uppercase tracking-[0.06em] text-white/40';
const linkCls = 'roll-host flex min-h-[40px] min-w-[44px] items-center text-[13px] font-bold uppercase tracking-[0.04em] text-white/85 hover:text-white';

export function Footer() {
  const c = useCopy(copy);
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const wordY = useTransform(scrollYProgress, [0.4, 1], ['40%', '0%']);

  const go = useGoToSection();

  return (
    <footer ref={ref} id="download" className="site-footer relative overflow-hidden bg-[#0b0b0c] text-white">
      <Guides dark />
      <div className="frame relative z-10">
        {/* call to action */}
        <div className="grid gap-10 border-b border-white/10 py-24 md:grid-cols-4 md:py-32">
          <div className="md:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{c.kicker}</p>
            <h2 className="mt-6 whitespace-pre-line text-[48px] font-bold leading-[0.95] tracking-[-0.05em] md:text-[80px]">{c.title}</h2>
          </div>
          <div className="flex flex-col justify-end md:col-span-2 md:ps-8">
            <p className="max-w-md text-[15px] leading-relaxed text-white/60">{c.body}</p>
            <a
              href={LINKS.download}
              className="roll-host nudge mt-8 flex h-16 max-w-xl items-center justify-between bg-[#e63030] px-6 text-[13px] font-bold uppercase tracking-[0.06em] transition-colors hover:bg-white hover:text-[#0b0b0c]"
            >
              <span className="flex items-center gap-3">
                <Download size={18} />
                <Roll>{c.download}</Roll>
              </span>
              <ArrowRight size={18} />
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-[0.06em] text-white/45">
              <li className="text-white/25">{c.reqTitle}</li>
              {c.req.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
          <div>
            <p className={colTitle}>{c.navigation}</p>
            {c.nav.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className={linkCls}>
                <Roll>{n.label}</Roll>
              </button>
            ))}
          </div>
          <div>
            <p className={colTitle}>{c.resources}</p>
            <Link to="/docs" className={linkCls}>
              <Roll>{c.docs}</Roll>
            </Link>
            <Link to="/changelog" className={linkCls}>
              <Roll>{c.changelog}</Roll>
            </Link>
          </div>
          <div>
            <p className={colTitle}>{c.legal}</p>
            <Link to="/privacy" className={linkCls}>
              <Roll>{c.privacy}</Roll>
            </Link>
            <Link to="/terms" className={linkCls}>
              <Roll>{c.terms}</Roll>
            </Link>
            <Link to="/disclaimer" className={linkCls}>
              <Roll>{c.disclaimer}</Roll>
            </Link>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className={colTitle}>{c.contact}</p>
            <a href={`mailto:${LINKS.email}`} className="flex min-h-[40px] items-center text-[15px] font-semibold text-white hover:text-[#e63030]" dir="ltr">
              {LINKS.email}
            </a>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer" className={`${linkCls} mt-3 flex items-center gap-1`}>
              <Roll>Instagram</Roll> <ArrowUpRight size={13} />
            </a>
            <a href={LINKS.telegram} target="_blank" rel="noreferrer" className={`${linkCls} flex items-center gap-1`}>
              <Roll>Telegram</Roll> <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* wordmark */}
        <div className="relative select-none overflow-hidden" dir="ltr" aria-hidden="true">
          <motion.div
            style={{ y: wordY, fontSize: 'clamp(84px, 25.6vw, 410px)' }}
            className="text-center font-dm font-bold leading-[0.8] tracking-[-0.075em]"
          >
            anarchy
          </motion.div>
          <span
            className={`pointer-events-none absolute bottom-[8%] right-[3%] -rotate-[5deg] text-[#e63030] ${lang === 'ar' ? 'font-ruqaa font-bold' : 'font-script'}`}
            style={{ fontSize: 'clamp(36px, 8vw, 140px)' }}
          >
            {c.script}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-[11px] font-bold uppercase tracking-[0.06em] text-white/45">
          <span dir="ltr">2026 © Anarchy AI</span>
          <span>{c.rights}</span>
          <span dir="ltr">anarchy.lat</span>
        </div>
      </div>
    </footer>
  );
}

/** Small pill pinned to the corner that leads to the download. */
export function StickyCta() {
  const { lang } = useLanguage();
  const { scrollY } = useScroll();
  const [footerInView, setFooterInView] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => scrollY.on('change', (v) => setScrolled(v > 400)), [scrollY]);

  // The footer has its own large download button; step aside while it is on screen.
  useEffect(() => {
    const footer = document.querySelector('footer.site-footer');
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), { threshold: 0 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const shown = scrolled && !footerInView;
  return (
    <motion.a
      href={LINKS.download}
      initial={false}
      animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 16 }}
      transition={{ duration: 0.35 }}
      style={{ pointerEvents: shown ? 'auto' : 'none' }}
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className="site-nav roll-host fixed bottom-[max(1rem,env(safe-area-inset-bottom))] end-4 z-40 flex h-11 items-center gap-2 bg-[#0b0b0c] px-3.5 md:bottom-5 md:px-5 text-[11px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition-colors hover:bg-[#e63030] md:end-5"
    >
      <Download size={16} className="md:hidden" />
      <span className="sr-only md:not-sr-only">
        <Roll>{lang === 'ar' ? 'حمّل Anarchy' : 'Get Anarchy'}</Roll>
      </span>
      <span className="hidden text-white/45 md:inline">{lang === 'ar' ? 'من' : 'from'}</span>
      <span dir="ltr">$5</span>
    </motion.a>
  );
}
