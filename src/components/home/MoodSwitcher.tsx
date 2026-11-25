import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { SectionHeading, Reveal } from './primitives';

const moods = [
  {
    src: '/renders/villa-original.webp',
    en: { name: 'Source render', note: 'The view exactly as it left 3ds Max.' },
    ar: { name: 'الصورة الأصلية', note: 'المنظر كما خرج من 3ds Max.' },
  },
  {
    src: '/renders/villa-fog.webp',
    en: { name: 'Morning fog', note: 'Soft light, haze and a quieter street.' },
    ar: { name: 'أجواء ضبابية', note: 'ضوء ناعم وضباب ومشهد أهدأ.' },
  },
  {
    src: '/renders/villa-night.webp',
    en: { name: 'Night falls', note: 'Interior glow and cool blue dusk.' },
    ar: { name: 'حين يحلّ الليل', note: 'إضاءة داخلية دافئة وغسق أزرق.' },
  },
  {
    src: '/renders/villa-sunset.webp',
    en: { name: 'Golden hour, new angle', note: 'Low sun, wet street, a fresh camera.' },
    ar: { name: 'غروب بزاوية جديدة', note: 'شمس منخفضة وشارع مبلل وكاميرا جديدة.' },
  },
  {
    src: '/renders/villa-night-detail.webp',
    en: { name: 'Warm night lighting', note: 'Deeper shadows, every lamp switched on.' },
    ar: { name: 'تفاصيل ليلية', note: 'ظلال أعمق وكل الأضواء مشتعلة.' },
  },
];

const AUTO_MS = 4500;

export function MoodSwitcher() {
  const { lang } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % moods.length), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  const heading =
    lang === 'ar'
      ? {
          eyebrow: 'الأجواء الجاهزة',
          title: 'صورة واحدة.',
          accent: 'كل الأجواء.',
          body: 'اختر جواً جاهزاً أو اكتب وصفك، وسيحافظ Anarchy AI على تصميمك ويغيّر الضوء والوقت والطقس والزاوية.',
          source: 'الأصل',
          made: 'جميعها من صورة واحدة',
        }
      : {
          eyebrow: 'Mood presets',
          title: 'One image.',
          accent: 'Every mood.',
          body: 'Pick a preset or describe the scene. Anarchy AI keeps your architecture intact and changes the light, time, weather and camera around it.',
          source: 'Source',
          made: 'All from one source image',
        };

  const current = moods[active];

  return (
    <section id="moods" className="relative mx-auto max-w-7xl px-6 py-28 lg:py-36">
      <SectionHeading index="01" eyebrow={heading.eyebrow} title={heading.title} accent={heading.accent} body={heading.body} />

      <Reveal delay={0.1} className="mt-14 grid gap-6 lg:grid-cols-12">
        {/* Stage */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-black lg:col-span-8 aspect-[1092/1008] lg:aspect-[4/3]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={current.src}
              src={current.src}
              alt={current[lang].name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />

          <div className="absolute bottom-5 start-5 end-5 flex items-end justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/60">
                {String(active + 1).padStart(2, '0')} / {String(moods.length).padStart(2, '0')}
              </span>
              <p className="mt-1 text-xl font-semibold text-white sm:text-2xl">{current[lang].name}</p>
            </div>

            {/* Source inset, shown on generated moods */}
            <AnimatePresence>
              {active !== 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="hidden sm:block w-36 overflow-hidden rounded-lg border border-white/20 shadow-xl"
                >
                  <img src={moods[0].src} alt="" className="block aspect-[4/3] w-full object-cover" />
                  <span className="block bg-black/70 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-white/70">
                    {heading.source}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mood list */}
        <div className="flex flex-col lg:col-span-4">
          <ol className="flex flex-col lg:flex-1 divide-y divide-white/[0.06] rounded-2xl border border-white/10 bg-white/[0.02]">
            {moods.map((m, i) => {
              const on = i === active;
              return (
                <li key={m.src} className="lg:flex-1">
                  <button
                    onClick={() => {
                      setActive(i);
                      setPaused(true);
                    }}
                    className={`relative flex h-full w-full items-center gap-4 px-5 py-4 text-start transition ${
                      on ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <img
                      src={m.src}
                      alt=""
                      className={`h-12 w-12 flex-none rounded-md object-cover transition ${on ? '' : 'opacity-50 grayscale'}`}
                    />
                    <span className="min-w-0">
                      <span className={`block text-sm font-semibold ${on ? 'text-white' : 'text-gray-400'}`}>
                        {m[lang].name}
                      </span>
                      <span className="block truncate text-xs text-gray-500">{m[lang].note}</span>
                    </span>
                    {on && (
                      <span className="absolute bottom-0 start-0 h-[2px] w-full overflow-hidden bg-white/5">
                        <motion.span
                          key={`${active}-${paused}`}
                          className="block h-full bg-anarchy-red"
                          initial={{ width: paused ? '100%' : '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: paused ? 0 : AUTO_MS / 1000, ease: 'linear' }}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-5 text-sm text-gray-500">{heading.made}</p>
        </div>
      </Reveal>
    </section>
  );
}
