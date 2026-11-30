import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Eyebrow, Guides, Reveal, SplitTitle, useCopy, useIsDesktop } from './ui';

type Mood = {
  src: string;
  en: { name: string; prompt: string };
  ar: { name: string; prompt: string };
  tags: string[];
};

// One source view of the same villa, re-lit by mood presets inside Anarchy.
const moods: Mood[] = [
  {
    src: '/gallery/mood-rain.webp',
    en: { name: 'Rainy day', prompt: 'Overcast rainy day, soft diffused light, wet pavement.' },
    ar: { name: 'يوم ممطر', prompt: 'سماء ملبدة ومطر، ضوء ناعم منتشر، أرصفة مبللة.' },
    tags: ['Weather', 'Preset'],
  },
  {
    src: '/gallery/mood-fog.webp',
    en: { name: 'Morning fog', prompt: 'Add realistic atmospheric fog, soft diffused light.' },
    ar: { name: 'ضباب الصباح', prompt: 'أضف ضباباً واقعياً وضوءاً ناعماً منتشراً.' },
    tags: ['Atmosphere', 'Preset'],
  },
  {
    src: '/gallery/mood-spring.webp',
    en: { name: 'Spring', prompt: 'Spring atmosphere, almond blossoms, fresh light.' },
    ar: { name: 'ربيع', prompt: 'أجواء ربيعية، أزهار اللوز، ضوء منعش.' },
    tags: ['Season', 'Preset'],
  },
  {
    src: '/gallery/mood-autumn.webp',
    en: { name: 'Autumn', prompt: 'Ultra-realistic autumn scene, overcast sky, fallen leaves.' },
    ar: { name: 'خريف', prompt: 'مشهد خريفي واقعي، سماء غائمة، أوراق متساقطة.' },
    tags: ['Season', 'Preset'],
  },
  {
    src: '/gallery/mood-night.webp',
    en: { name: 'Night falls', prompt: 'Convert daytime to a moody night shot, warm interior glow.' },
    ar: { name: 'حين يحلّ الليل', prompt: 'حوّل النهار إلى لقطة ليلية، مع إضاءة داخلية دافئة.' },
    tags: ['Lighting', 'Preset'],
  },
];

const copy = {
  en: {
    title: 'One view.\nEvery mood.',
    body: 'The same villa, five presets. The architecture stays put; the weather, the season and the light move around it.',
    prompt: 'Prompt',
    set: '© 2026 · five presets',
  },
  ar: {
    title: 'لقطة وحدة.\nكل الأجواء.',
    body: 'نفس الفيلا، خمسة أجواء جاهزة. التصميم يبقى ثابتاً، والطقس والموسم والضوء تتغير حوله.',
    prompt: 'الوصف',
    set: '© 2026 · خمسة أجواء',
  },
};

function MoodCard({ mood, index, total }: { readonly mood: Mood; readonly index: number; readonly total: number }) {
  const c = useCopy(copy);
  const isAr = c === copy.ar;
  const t = isAr ? mood.ar : mood.en;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, index === total - 1 ? 1 : 0.9]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, index === total - 1 ? 0 : 0.6]);
  const desktop = useIsDesktop();
  const imgY = useTransform(scrollYProgress, [0, 1], desktop ? ['0%', '8%'] : ['0%', '0%']);

  return (
    <div ref={ref} className="h-[92vh] md:h-[100vh]">
      <motion.div
        style={{ scale, top: `calc(64px + ${index * 14}px)` }}
        className="sticky h-[78vh] origin-top overflow-hidden bg-black md:h-[84vh]"
      >
        <motion.img
          style={{ y: imgY }}
          src={mood.src}
          alt={t.name}
          loading="lazy"
          className="absolute inset-0 h-[110%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c0303]/90 via-[#e63030]/10 via-30% to-transparent to-60%" />
        <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black" />

        <div className="absolute inset-x-0 bottom-0 grid gap-4 p-5 text-white md:grid-cols-4 md:p-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-white/60" dir="ltr">
            {String(index + 1).padStart(2, '0')}.
          </span>
          <div className="md:col-span-2">
            <p className="text-[28px] font-bold leading-none tracking-[-0.03em] md:text-[44px]">{t.name}</p>
            <p className="mt-3 max-w-md text-sm text-white/75">
              <span className="me-2 text-[11px] font-bold uppercase tracking-[0.06em] text-white/45">{c.prompt}</span>
              {t.prompt}
            </p>
          </div>
          <ul className="flex flex-wrap items-end gap-2 md:justify-end">
            {mood.tags.map((tag) => (
              <li key={tag} className="border border-white/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export function Moods() {
  const c = useCopy(copy);
  return (
    <section id="moods" className="relative bg-[#0b0b0c] text-white">
      <Guides dark />
      <div className="frame relative z-10 grid gap-8 pb-12 pt-24 md:grid-cols-4 md:pt-32">
        <div className="md:col-span-2">
          <Eyebrow en="Mood presets" ar="الأجواء" dark />
          <SplitTitle text={c.title} className="mt-8 text-[52px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[84px]" />
        </div>
        <Reveal className="flex flex-col justify-end md:col-span-2 md:ps-8">
          <p className="max-w-md text-[15px] leading-relaxed text-white/65">{c.body}</p>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.06em] text-white/40">{c.set}</p>
        </Reveal>
      </div>
      <div className="frame relative z-10 pb-24">
        {moods.map((m, i) => (
          <MoodCard key={m.src} mood={m} index={i} total={moods.length} />
        ))}
      </div>
    </section>
  );
}
