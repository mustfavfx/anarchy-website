import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { EASE, Guides, LINKS, Roll, scrollToId, useCopy } from './ui';
import { HeroGraph } from './HeroGraph';
import { VaultField } from './VaultField';

const copy = {
  en: {
    year: '2026 ©',
    meta: ['01.  Image generation', '02.  Video from stills', '03.  Upscale to 8K'],
    platform: 'Windows 10 / 11',
    script: 'every mood, rendered.',
    body: 'An AI workstation for architects. Bring a view from your 3D software, branch it on a canvas, and get finished renders, short clips and 8K finals from the leading engines.',
    cta: 'Download for Windows',
    engines: 'image engines',
    enginesNote: 'plus 11 video engines',
    stay: 'Stay',
    connected: 'connected',
    worksWith: 'Sends views from',
  },
  ar: {
    year: '2026 ©',
    meta: ['01.  توليد الصور', '02.  فيديو من الصور', '03.  تكبير حتى 8K'],
    platform: 'ويندوز 10 / 11',
    script: 'كل الأجواء',
    body: 'محطة عمل بالذكاء الاصطناعي للمعماريين. أحضر لقطة من برنامجك ثلاثي الأبعاد، فرّعها على الكانفس، واحصل على رندرات جاهزة ومقاطع قصيرة ونتائج بدقة 8K من أقوى المحركات.',
    cta: 'تحميل لويندوز',
    engines: 'محرك صور',
    enginesNote: 'و11 محرك فيديو',
    stay: 'ابقَ',
    connected: 'على تواصل',
    worksWith: 'يستقبل اللقطات من',
  },
};

const engineLogos = [
  { src: '/engines/google.png', invert: false },
  { src: '/engines/openai.png', invert: true },
  { src: '/engines/bfl.png', invert: true },
  { src: '/engines/bytedance.png', invert: false },
];

const tools = [
  { name: '3ds Max', logo: '/engines/3dsmax.png' },
  { name: 'Revit', logo: '/engines/revit.png' },
  { name: 'SketchUp', logo: '/engines/sketchup.png' },
  { name: 'ArchiCAD', logo: '/engines/archicad.png' },
];

const WORD = 'anarchy';

export function Hero() {
  const c = useCopy(copy);
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const graphY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-[#0b0b0c] pt-14 text-white">
      <motion.div style={{ opacity: fieldOpacity }} className="absolute inset-0">
        <VaultField className="h-full w-full opacity-70" />
      </motion.div>
      <motion.div style={{ y: graphY }} className="absolute inset-x-0 bottom-0 top-14 opacity-60 md:opacity-75">
        <HeroGraph className="h-full w-full" />
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/70 to-transparent" />
      <Guides dark />

      <div className="frame relative z-10 flex min-h-[calc(100svh-56px)] flex-col">
        {/* meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="grid grid-cols-2 gap-y-2 border-b border-white/10 py-4 text-[11px] font-bold uppercase tracking-[0.06em] md:grid-cols-4"
        >
          <span className="text-white/50">{c.year}</span>
          {c.meta.map((m, i) => (
            <span key={m} className={`whitespace-pre ${i === 0 ? '' : 'hidden md:block'} ${i === 2 ? 'md:text-end' : ''}`}>
              {m}
            </span>
          ))}
        </motion.div>

        <div className="flex flex-1 flex-col justify-end pb-8 pt-16 md:pb-10">
          {/* wordmark */}
          <motion.div style={{ y: wordY }} className="relative select-none" dir="ltr">
            <h1 className="sr-only">Anarchy AI — AI render workstation for architects</h1>
            <div
              aria-hidden="true"
              className="flex justify-between font-dm font-bold leading-[0.78] tracking-[-0.075em] text-white"
              style={{ fontSize: 'clamp(84px, 25.6vw, 410px)' }}
            >
              {WORD.split('').map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.2, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </div>
            <motion.span
              aria-hidden="true"
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1.6, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className={`pointer-events-none absolute bottom-[2%] right-[2%] block -rotate-[5deg] whitespace-nowrap text-[#e63030] ${
                lang === 'ar' ? 'font-ruqaa font-bold' : 'font-script'
              }`}
              style={{ fontSize: lang === 'ar' ? 'clamp(40px, 9vw, 150px)' : 'clamp(44px, 10.5vw, 176px)' }}
            >
              {c.script}
            </motion.span>
          </motion.div>

          {/* lower band */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
            className="mt-10 grid gap-8 md:grid-cols-4 md:items-end"
          >
            <div className="order-3 flex items-center gap-4 md:order-1">
              <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="roll-host flex min-h-[40px] items-center text-[11px] font-bold uppercase tracking-[0.06em] text-white/80 hover:text-white">
                <Roll>Instagram</Roll>
              </a>
              <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="roll-host flex min-h-[40px] items-center text-[11px] font-bold uppercase tracking-[0.06em] text-white/80 hover:text-white">
                <Roll>Telegram</Roll>
              </a>
              <span className="ms-2 text-[11px] font-bold uppercase leading-tight tracking-[0.06em]">
                <span className="block text-white/40">{c.stay}</span>
                {c.connected}
              </span>
            </div>

            <div className="order-1 md:order-2 md:col-span-2">
              <p className="max-w-[520px] text-[15px] leading-relaxed text-white/75 md:text-base">{c.body}</p>
              <a
                href={LINKS.download}
                className="roll-host nudge mt-6 flex h-14 w-full max-w-[520px] items-center justify-between bg-white px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0c] transition-colors hover:bg-[#e63030] hover:text-white"
              >
                <Roll>{c.cta}</Roll>
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="order-2 flex items-center gap-4 md:order-3 md:justify-end">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {engineLogos.map((e) => (
                  <span key={e.src} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#0b0b0c] bg-white">
                    <img src={e.src} alt="" className={`h-5 w-5 object-contain ${e.invert ? '' : ''}`} />
                  </span>
                ))}
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#0b0b0c] bg-[#e63030] text-[11px] font-bold">
                  +12
                </span>
              </div>
              <span className="text-[11px] font-bold uppercase leading-tight tracking-[0.04em]">
                <span className="text-[#e63030]">16</span> {c.engines}
                <span className="block text-white/45">{c.enginesNote}</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* tools strip */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 py-5 text-[13px] font-semibold text-white/70">
          <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-white/40">{c.worksWith}</span>
          {tools.map((t) => (
            <span key={t.name} className="flex items-center gap-2" dir="ltr">
              <img src={t.logo} alt="" className="h-5 w-5 rounded object-contain" />
              {t.name}
            </span>
          ))}
          <button
            onClick={() => scrollToId('capabilities')}
            className="roll-host ms-auto hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-white md:flex"
          >
            <Roll>{lang === 'ar' ? 'اكتشف' : 'Explore'}</Roll>
            <ArrowUpRight size={14} className="rotate-90" />
          </button>
        </div>
      </div>
    </section>
  );
}
