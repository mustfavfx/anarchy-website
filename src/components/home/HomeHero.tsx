import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { AppFrame } from './primitives';

const copy = {
  en: {
    pill: 'Desktop app for architects · Windows',
    title: 'Every mood of your design,',
    accent: 'rendered in minutes.',
    body: 'Bring in a view from 3ds Max, Revit, SketchUp or ArchiCAD. Anarchy AI runs the best image models side by side and turns one view into golden hours, night scenes, fog and finished client renders.',
    download: 'Download for Windows',
    explore: 'See what it does',
    worksWith: 'Works with',
    appAlt: 'The Anarchy AI node builder with one source render branching into several AI variations',
  },
  ar: {
    pill: 'برنامج للمعماريين · ويندوز',
    title: 'كل أجواء تصميمك،',
    accent: 'بدقائق.',
    body: 'أضف لقطة من 3ds Max أو Revit أو SketchUp أو ArchiCAD، وسيشغّل Anarchy AI أقوى نماذج الصور جنباً إلى جنب ليحوّل المنظر الواحد إلى غروب وليل وضباب ورندرات جاهزة للعميل.',
    download: 'تحميل لويندوز',
    explore: 'اكتشف ما يقدّمه',
    worksWith: 'يعمل مع',
    appAlt: 'واجهة Anarchy AI وفيها صورة أصلية تتفرع إلى عدة نتائج',
  },
};

const integrations = [
  { name: '3ds Max', logo: '/engines/3dsmax.png' },
  { name: 'Revit', logo: '/engines/revit.png' },
  { name: 'SketchUp', logo: '/engines/sketchup.png' },
  { name: 'ArchiCAD', logo: '/engines/archicad.png' },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function HomeHero() {
  const { lang } = useLanguage();
  const c = copy[lang];
  const shotRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: shotRef, offset: ['start end', 'start 0.35'] });
  const tilt = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <section id="top" className="relative">
      {/* Full-bleed render */}
      <div className="relative min-h-[100svh] overflow-hidden">
        <img
          src="/renders/pool-villa-night.webp"
          alt=""
          aria-hidden="true"
          {...{ fetchpriority: 'high' }}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] rtl:-scale-x-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-anarchy-dark via-anarchy-dark/80 to-anarchy-dark/10" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-anarchy-dark to-transparent" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pb-28 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 text-xs text-gray-300 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-anarchy-red" />
              {c.pill}
            </span>

            <h1 className="mt-7 text-[44px] leading-[1.02] sm:text-6xl lg:text-[80px] font-semibold tracking-[-0.035em] text-white">
              {c.title}
              <br />
              <span
                className={
                  lang === 'ar'
                    ? 'text-anarchy-red'
                    : 'font-display italic font-normal tracking-[-0.01em] text-anarchy-red'
                }
              >
                {c.accent}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-gray-300/90">{c.body}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('download')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-anarchy-red px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(230,48,48,0.8)] transition hover:bg-[#ff3b3b]"
              >
                <Download size={17} />
                {c.download}
              </button>
              <button
                onClick={() => scrollTo('moods')}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/[0.09]"
              >
                {c.explore}
                <ArrowDown size={15} className="text-gray-400" />
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
              <span className="text-[11px] uppercase tracking-[0.2em] text-gray-500">{c.worksWith}</span>
              {integrations.map((i) => (
                <span key={i.name} className="inline-flex items-center gap-2">
                  <img src={i.logo} alt="" className="h-5 w-5 rounded object-contain" />
                  {i.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Product shot rising out of the hero */}
      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6" style={{ perspective: 1600 }}>
        <motion.div ref={shotRef} style={{ rotateX: tilt, scale, transformOrigin: 'center top' }}>
          <div className="absolute -inset-x-10 -top-10 bottom-10 -z-10 rounded-[40px] bg-anarchy-red/20 blur-[90px]" />
          <AppFrame src="/screenshots/app/builder-cv.webp" alt={c.appAlt} eager />
        </motion.div>
      </div>
    </section>
  );
}
