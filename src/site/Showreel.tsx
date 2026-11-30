import { motion, useScroll, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Eyebrow, Guides, Reveal, useCopy } from './ui';

const copy = {
  en: {
    title: 'Inside',
    body: 'Fast, precise and built around the way architects already work — from the first capture to the image on the client’s screen.',
    stamp: '© 2026',
    shotLabel: 'Node builder',
    shotNote: 'One source, many branches, every engine side by side.',
    madeIn: 'Made in',
    gridNote: 'Interiors, facades, plans and night shots — all generated in the app.',
  },
  ar: {
    title: 'من الداخل',
    body: 'سريع ودقيق ومبني على طريقة شغل المعماري — من أول لقطة حتى الصورة على شاشة العميل.',
    stamp: '© 2026',
    shotLabel: 'محرر العقد',
    shotNote: 'مصدر واحد، فروع كثيرة، وكل المحركات جنباً إلى جنب.',
    madeIn: 'صُنعت في',
    gridNote: 'ديكورات، واجهات، مخططات ولقطات ليلية — كلها مولّدة داخل البرنامج.',
  },
};

const grid = [
  '/gallery/bedroom.webp',
  '/gallery/terracotta.webp',
  '/gallery/fog-portrait.webp',
  '/gallery/neon-construction.webp',
  '/gallery/classic-arches.webp',
  '/gallery/scandi-interior.webp',
  '/gallery/modern-day.webp',
  '/gallery/classic-night.webp',
  '/gallery/luxury-interior.webp',
];

const screens = [
  {
    src: '/screenshots/app/builder-branches.webp',
    en: { title: 'Branch a room', body: 'One interior, a dozen directions — each node keeps its own engine and prompt.' },
    ar: { title: 'فرّع الغرفة', body: 'ديكور واحد واتجاهات كثيرة — كل عقدة تحفظ محركها ووصفها.' },
  },
  {
    src: '/screenshots/app/history-tree.webp',
    en: { title: 'History as a tree', body: 'See how every result grew from its source, then restore the image or the whole linked workflow.' },
    ar: { title: 'السجل كشجرة', body: 'شوف كيف تفرّعت كل نتيجة من أصلها، واسترجع الصورة أو سير العمل المرتبط كاملاً.' },
  },
  {
    src: '/screenshots/app/builder-classic.webp',
    en: { title: 'Compare side by side', body: 'Results line up on the canvas so you can pick the winner before you upscale.' },
    ar: { title: 'قارن جنباً إلى جنب', body: 'النتائج تصطف على الكانفس حتى تختار الأفضل قبل التكبير.' },
  },
  {
    src: '/screenshots/app/presets.webp',
    contain: true,
    en: { title: 'Preset prompts', body: 'Photorealistic render, developer finish, construction state, night scene — one click each.' },
    ar: { title: 'أوصاف جاهزة', body: 'رندر واقعي، تشطيب مطوّر، حالة إنشائية، لقطة ليلية — بضغطة وحدة.' },
  },
  {
    src: '/screenshots/app/integrations-all.webp',
    en: { title: 'Connectors', body: '3ds Max, Revit, SketchUp, ArchiCAD and AutoCAD from one Integrations page.' },
    ar: { title: 'الموصلات', body: '3ds Max و Revit و SketchUp و ArchiCAD و AutoCAD من صفحة إضافات وحدة.' },
  },
  {
    src: '/screenshots/app/builder-interiors.webp',
    en: { title: 'The whole project', body: 'Sources, branches and finals of a building on one canvas, with the preview on the right.' },
    ar: { title: 'المشروع كاملاً', body: 'أصول المبنى وفروعه ونتائجه النهائية على كانفس واحد، والمعاينة على اليمين.' },
  },
];

/** App screenshots that slide sideways while the page scrolls down. */
function ScreensRail() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const sign = lang === 'ar' ? 1 : -1;
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, sign * distance]);
  const current = useTransform(scrollYProgress, (p) =>
    String(Math.min(screens.length, Math.floor(p * screens.length) + 1)).padStart(2, '0'),
  );

  return (
    <div ref={ref} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="frame mb-8 flex items-end justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-white/45">
          <span>{lang === 'ar' ? 'لقطات من البرنامج' : 'Screens from the app'}</span>
          <span dir="ltr">
            <motion.span className="text-white">{current}</motion.span> / {String(screens.length).padStart(2, '0')}
          </span>
        </div>
        <motion.div ref={track} style={{ x }} className="flex w-max gap-4 px-5 md:gap-6 md:px-10">
          {screens.map((s, i) => (
            <figure key={s.src} className="zoom-host w-[84vw] md:w-[56vw] lg:w-[48vw]">
              <div className="zoom-frame relative aspect-[16/9] overflow-hidden border border-white/10 bg-[#141414]">
                <img
                  src={s.src}
                  alt={s[lang].title}
                  loading="lazy"
                  className={`h-full w-full ${s.contain ? 'object-contain p-6' : 'object-cover object-left-top'}`}
                />
              </div>
              <figcaption className="mt-4 grid grid-cols-[auto_1fr] gap-x-5">
                <span className="text-[11px] font-bold text-[#e63030]" dir="ltr">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>
                  <span className="block text-[20px] font-bold tracking-[-0.02em] md:text-[24px]">{s[lang].title}</span>
                  <span className="mt-1 block max-w-md text-sm text-white/55">{s[lang].body}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function ExpandingShot() {
  const c = useCopy(copy);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const width = useTransform(scrollYProgress, [0, 1], ['62%', '100%']);
  const radius = useTransform(scrollYProgress, [0, 1], [24, 0]);
  return (
    <div ref={ref} className="flex justify-center">
      <motion.figure style={{ width, borderRadius: radius }} className="relative min-w-[92%] overflow-hidden bg-black md:min-w-0">
        <img src="/screenshots/app/builder-cv.webp" alt={c.shotLabel} loading="lazy" className="block w-full" />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-black/85 to-transparent p-5 pt-16 md:p-8">
          <span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{c.shotLabel}</span>
            <span className="mt-1 block text-lg font-semibold md:text-2xl">{c.shotNote}</span>
          </span>
        </figcaption>
      </motion.figure>
    </div>
  );
}

function ZoomOutGrid() {
  const c = useCopy(copy);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.75], [3.05, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.6, 0.85], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.6, 0.85], [40, 0]);

  return (
    <div ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.div style={{ scale }} className="grid h-[100svh] w-full grid-cols-3 grid-rows-3 gap-2 p-2 md:gap-3 md:p-3">
          {grid.map((src) => (
            <div key={src} className="overflow-hidden bg-[#161616]">
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </motion.div>
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/45 px-6 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-white/70">{c.madeIn}</p>
          <p className="font-dm text-[64px] font-bold leading-none tracking-[-0.06em] md:text-[150px]" dir="ltr">
            anarchy<span className="text-[#e63030]">.</span>
          </p>
          <p className="mt-4 max-w-md text-sm text-white/75 md:text-base">{c.gridNote}</p>
        </motion.div>
      </div>
    </div>
  );
}

export function Showreel() {
  const c = useCopy(copy);
  return (
    <section id="inside" className="relative bg-[#0b0b0c] text-white">
      <Guides dark />
      <div className="frame relative z-10 grid gap-8 pb-14 pt-24 md:grid-cols-4 md:pt-32">
        <div>
          <Eyebrow en="Inside the app" ar="داخل البرنامج" dark />
          <Reveal>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/60">{c.body}</p>
          </Reveal>
        </div>
        <div className="md:col-span-3 md:ps-8">
          <Reveal>
            <p className="text-[72px] font-bold leading-[0.85] tracking-[-0.06em] md:text-[150px] xl:text-[190px]">{c.title}</p>
          </Reveal>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.06em] text-white/40">{c.stamp}</p>
        </div>
      </div>
      <div className="relative z-10 pb-10">
        <ExpandingShot />
      </div>
      <ScreensRail />
      <ZoomOutGrid />
    </section>
  );
}
