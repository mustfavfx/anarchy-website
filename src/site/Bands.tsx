import { Guides, Reveal, RollingNumber, useCopy } from './ui';

const numbersCopy = {
  en: [
    { value: '16', label: 'Image engines', note: 'Nano Banana, GPT Image, Seedream, FLUX, Kling, Qwen, Krea' },
    { value: '11', label: 'Video engines', note: 'Veo 3.1, Kling, Seedance, MAGI-2, PixVerse, Grok' },
    { value: '10', label: 'Credits per dollar', note: 'Plus up to 25% bonus on larger top-ups' },
    { value: '$5', label: 'Smallest top-up', note: 'No subscription, no monthly fee' },
  ],
  ar: [
    { value: '16', label: 'محرك صور', note: 'Nano Banana و GPT Image و Seedream و FLUX و Kling و Qwen و Krea' },
    { value: '11', label: 'محرك فيديو', note: 'Veo 3.1 و Kling و Seedance و MAGI-2 و PixVerse و Grok' },
    { value: '10', label: 'كريدت لكل دولار', note: 'وهدية تصل إلى 25% على المبالغ الأكبر' },
    { value: '$5', label: 'أقل شحن', note: 'بدون اشتراك وبدون رسوم شهرية' },
  ],
};

/** Red band of headline numbers that roll into place. */
export function Numbers() {
  const items = useCopy(numbersCopy);
  return (
    <section className="relative bg-[#e63030] text-white">
      <div className="frame grid sm:grid-cols-2 md:grid-cols-4">
        {items.map((n, i) => (
          <Reveal
            key={n.label}
            delay={i * 0.06}
            y={16}
            className="flex min-h-[260px] flex-col justify-between border-white/20 py-8 sm:px-6 md:min-h-[300px] md:border-s md:first:border-s-0 md:first:ps-0"
          >
            <div className="flex items-start justify-between text-[11px] font-bold uppercase tracking-[0.06em]">
              <span dir="ltr">{String(i + 1).padStart(2, '0')}.</span>
              <span className="max-w-[60%] text-end">{n.label}</span>
            </div>
            <div>
              <RollingNumber value={n.value} className="text-[88px] font-bold tracking-[-0.06em] md:text-[110px]" delay={i * 0.08} />
              <p className="mt-2 text-sm text-white/75">{n.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const marqueeCopy = {
  en: ['Built for architects', 'صُمّم للمعماريين'],
  ar: ['صُمّم للمعماريين', 'Built for architects'],
};

const strip = [
  '/gallery/classic-photoreal.webp',
  '/gallery/modern-dusk.webp',
  '/gallery/entry-wall.webp',
  '/gallery/iso-plan-c.webp',
  '/gallery/classic-overcast.webp',
  '/gallery/clay-afternoon.webp',
];

/** Giant scrolling line of text with small renders between the phrases. */
export function Marquee() {
  const [a, b] = useCopy(marqueeCopy);
  const phrases = [a, b, a, b];
  const row = (
    <div className="flex shrink-0 items-center">
      {phrases.map((p, i) => (
        <div key={i} className="flex items-center">
          <span className="whitespace-nowrap px-8 text-[72px] font-bold leading-none tracking-[-0.05em] md:text-[150px]">
            {p}
            <span className="text-[#e63030]">.</span>
          </span>
          <img src={strip[i % strip.length]} alt="" loading="lazy" className="h-[60px] w-[90px] object-cover md:h-[110px] md:w-[160px]" />
        </div>
      ))}
    </div>
  );
  return (
    <section className="marquee-host relative overflow-hidden border-y border-black/[0.07] bg-white py-14 md:py-20" aria-label={a}>
      <Guides />
      <div className="marquee-track relative z-10" dir="ltr">
        {row}
        {row}
      </div>
    </section>
  );
}
