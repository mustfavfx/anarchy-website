import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { EASE, LINKS, Roll, useCopy, useGoToSection } from './ui';

const copy = {
  en: {
    tag: 'For architects',
    links: [
      { id: 'capabilities', label: 'Capabilities', count: '05' },
      { id: 'moods', label: 'Moods' },
      { id: 'workflow', label: 'Workflow' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'faq', label: 'FAQ' },
    ],
    download: 'Download',
    menu: 'Menu',
    close: 'Close',
    navigation: 'Navigation',
    contact: 'Contact',
    lang: 'عربي',
  },
  ar: {
    tag: 'للمعماريين',
    links: [
      { id: 'capabilities', label: 'القدرات', count: '05' },
      { id: 'moods', label: 'الأجواء' },
      { id: 'workflow', label: 'طريقة العمل' },
      { id: 'pricing', label: 'الأسعار' },
      { id: 'faq', label: 'الأسئلة' },
    ],
    download: 'تحميل',
    menu: 'القائمة',
    close: 'إغلاق',
    navigation: 'التنقل',
    contact: 'تواصل',
    lang: 'EN',
  },
};

export function Nav() {
  const c = useCopy(copy);
  const { toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const goToSection = useGoToSection();
  const go = (id: string) => {
    setOpen(false);
    // the open menu locks page scroll; release it before scrolling to the section
    document.body.style.overflow = '';
    goToSection(id);
  };

  return (
    <>
      <header className="site-nav fixed inset-x-0 top-0 z-50 border-b border-black/[0.07] bg-white/95 backdrop-blur-md">
        <div className="frame flex h-14 items-center justify-between gap-6">
          <Link to="/" className="flex h-11 items-center gap-2.5" aria-label="Anarchy AI home">
            <img src="/logo.png" alt="" className="h-7 w-7 rounded-md" />
            <span className="font-dm text-[19px] font-bold tracking-[-0.04em] text-[#0b0b0c]" dir="ltr">
              anarchy<sup className="ms-0.5 text-[9px] font-semibold">®</sup>
            </span>
            <span className="hidden whitespace-nowrap rounded-[3px] bg-[#e63030] px-1.5 py-[3px] text-[10px] font-bold uppercase leading-none tracking-[0.04em] text-white sm:inline-block">
              {c.tag}
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {c.links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="roll-host flex items-start gap-1 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.04em] text-[#0b0b0c]"
              >
                <Roll>{l.label}</Roll>
                {l.count && <span className="text-[9px] font-bold text-[#e63030]">{l.count}</span>}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="roll-host hidden h-9 items-center rounded-full border border-black/10 px-3.5 text-[12px] font-bold text-[#0b0b0c] transition-colors hover:border-black/30 sm:flex"
            >
              <Roll>{c.lang}</Roll>
            </button>
            <a
              href={LINKS.download}
              className="roll-host hidden h-9 items-center gap-2 rounded-full bg-[#0b0b0c] px-4 text-[12px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#e63030] sm:flex"
            >
              <Download size={14} />
              <Roll>{c.download}</Roll>
            </a>
            <button
              onClick={() => setOpen(true)}
              className="-me-2 flex h-11 w-11 flex-col items-end justify-center gap-[5px] pe-2 lg:hidden"
              aria-label={c.menu}
              aria-expanded={open}
            >
              <span className="h-[2px] w-5 bg-[#0b0b0c]" />
              <span className="h-[2px] w-3.5 bg-[#0b0b0c]" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="site-nav fixed inset-0 z-[60] flex flex-col bg-[#0b0b0c] text-white"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="frame flex h-14 items-center justify-between border-b border-white/10">
              <span className="font-dm text-[19px] font-bold tracking-[-0.04em]" dir="ltr">
                anarchy®
              </span>
              <button onClick={() => setOpen(false)} className="-me-3 flex h-11 items-center px-3 text-[12px] font-bold uppercase tracking-[0.06em]">
                {c.close}
              </button>
            </div>
            <div className="frame flex flex-1 flex-col justify-between py-8">
              <div>
                <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.08em] text-white/40">{c.navigation}</p>
                <ul className="space-y-1">
                  {c.links.map((l, i) => (
                    <motion.li
                      key={l.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease: EASE }}
                    >
                      <button
                        onClick={() => go(l.id)}
                        className="roll-host flex items-start gap-2 text-[44px] font-bold leading-[1.05] tracking-[-0.04em]"
                      >
                        <Roll>{l.label}</Roll>
                        {l.count && <span className="mt-2 text-xs text-[#e63030]">{l.count}</span>}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="space-y-5">
                <div className="flex gap-3">
                  <button
                    onClick={toggleLang}
                    className="h-11 rounded-full border border-white/20 px-5 text-sm font-bold"
                  >
                    {c.lang}
                  </button>
                  <a
                    href={LINKS.download}
                    className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#e63030] text-sm font-bold uppercase"
                  >
                    <Download size={16} />
                    {c.download}
                  </a>
                </div>
                <div className="flex gap-5 text-[12px] font-bold uppercase tracking-[0.06em] text-white/60">
                  <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="flex min-h-[44px] items-center gap-1">
                    Instagram <ArrowUpRight size={13} />
                  </a>
                  <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="flex min-h-[44px] items-center gap-1">
                    Telegram <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
