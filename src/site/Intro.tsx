import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { Eyebrow, Guides, Reveal, useCopy, useIsDesktop } from './ui';

const copy = {
  en: {
    statement:
      'Architecture does not need more software. It needs fewer steps between the model on your screen and the image your client says yes to.',
    sourceCap: 'Clay massing',
    resultCap: 'Golden hour',
    signature: 'Built for architects, by an architect.',
    note: 'Every render on this page was made in Anarchy.',
    left: 'Source',
    right: 'Result',
  },
  ar: {
    statement:
      'العمارة ما تحتاج برامج أكثر. تحتاج خطوات أقل بين المجسّم على شاشتك والصورة التي يوافق عليها عميلك.',
    sourceCap: 'كتلة طينية بيضاء',
    resultCap: 'ساعة الغروب',
    signature: 'صُمّم للمعماريين، بيد معماري.',
    note: 'كل الرندرات في هذه الصفحة صُنعت داخل Anarchy.',
    left: 'الأصل',
    right: 'النتيجة',
  },
};

function Word({ word, progress, range }: { readonly word: string; readonly progress: MotionValue<number>; readonly range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  );
}

/** A paragraph whose words light up one by one as it scrolls through the viewport. */
function ScrollWords({ text, className = '' }: { readonly text: string; readonly className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

export function Intro() {
  const c = useCopy(copy);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const desktop = useIsDesktop();
  const upSlow = useTransform(scrollYProgress, [0, 1], desktop ? [60, -60] : [0, 0]);
  const upFast = useTransform(scrollYProgress, [0, 1], desktop ? [160, -140] : [0, 0]);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-white py-24 md:py-36">
      <Guides />
      <div className="frame relative z-10 grid gap-10 md:grid-cols-4 md:gap-0">
        <motion.figure style={{ y: upSlow }} className="zoom-host md:pe-8">
          <div className="zoom-frame aspect-[4/5] bg-[#f3f3f2]">
            <img src="/gallery/clay-massing.webp" alt={c.sourceCap} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em]">
            <span>{c.sourceCap}</span>
            <span className="text-black/40">01 · {c.left}</span>
          </figcaption>
        </motion.figure>

        <div className="md:col-span-2 md:px-10">
          <Reveal>
            <Eyebrow en="Who it's for" ar="لمن صُمّم" />
          </Reveal>
          <ScrollWords
            text={c.statement}
            className="mt-10 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[40px] lg:text-[46px]"
          />
          <Reveal delay={0.1} className="mt-12 flex items-center gap-4">
            <img src="/logo.png" alt="" className="h-11 w-11 rounded-full" />
            <div className="text-sm">
              <p className="font-bold">{c.signature}</p>
              <p className="text-black/50">{c.note}</p>
            </div>
          </Reveal>
        </div>

        <motion.figure style={{ y: upFast }} className="zoom-host md:mt-48 md:ps-8">
          <div className="zoom-frame aspect-[4/5] bg-[#f3f3f2]">
            <img src="/gallery/clay-golden.webp" alt={c.resultCap} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.06em]">
            <span>{c.resultCap}</span>
            <span className="text-[#e63030]">02 · {c.right}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
