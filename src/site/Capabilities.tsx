import { ArrowRight } from 'lucide-react';
import { Eyebrow, Guides, LINKS, Reveal, Roll, SplitTitle, useCopy } from './ui';

type Item = {
  ar: string;
  images: [string, string];
  drift?: boolean;
  en: { title: string; body: string; meta: string; tags: string[] };
  arCopy: { title: string; body: string; meta: string; tags: string[] };
};

const items: Item[] = [
  {
    ar: 'توليد الصور',
    images: ['/gallery/classic-golden.webp', '/gallery/mood-night.webp'],
    en: {
      title: 'Image generation',
      body: 'Turn a viewport capture, a sketch or a white model into a finished render. Keep the architecture, change the light, the season, the materials or the camera.',
      meta: '16 image engines',
      tags: ['Nano Banana 2.1', 'Nano Banana Pro', 'GPT Image 2.6', 'Seedream 5.5', 'FLUX 3 Image', 'Kling Image 4.0', 'Qwen Image 2.1', 'Krea 2 Large'],
    },
    arCopy: {
      title: 'توليد الصور',
      body: 'حوّل لقطة من البرنامج أو سكتش أو مجسّماً أبيض إلى رندر نهائي. يبقى التصميم كما هو، وتتغير الإضاءة والموسم والمواد وزاوية الكاميرا.',
      meta: '16 محرك صور',
      tags: ['Nano Banana 2.1', 'Nano Banana Pro', 'GPT Image 2.6', 'Seedream 5.5', 'FLUX 3 Image', 'Kling Image 4.0', 'Qwen Image 2.1', 'Krea 2 Large'],
    },
  },
  {
    ar: 'التعديل والقص',
    images: ['/gallery/shell-core.webp', '/gallery/scandi-interior.webp'],
    en: {
      title: 'Edit, mask & extend',
      body: 'Paint a mask, pick an area with the magic wand, or annotate several spots with one instruction each. Extend the frame on any side and compare before and after.',
      meta: 'Precise edits',
      tags: ['Mask editing', 'Magic wand', 'Annotate areas', 'Extend image', 'Upscale', 'Before / After'],
    },
    arCopy: {
      title: 'تعديل وقناع وتوسيع',
      body: 'ارسم قناعاً، أو حدّد منطقة بالعصا السحرية، أو علّم عدة أماكن بتعليمة لكل واحد. وسّع الصورة من أي جهة وقارن قبل وبعد.',
      meta: 'تعديل دقيق',
      tags: ['تعديل بالقناع', 'العصا السحرية', 'تعليم المناطق', 'توسيع الصورة', 'تكبير الدقة', 'قبل / بعد'],
    },
  },
  {
    ar: 'الفيديو',
    images: ['/gallery/low-angle-golden.webp', '/gallery/pink-dusk.webp'],
    drift: true,
    en: {
      title: 'Video from stills',
      body: 'Give a render a start frame, an end frame or a camera move and get a short clip for the presentation or the client’s phone.',
      meta: '11 video engines',
      tags: ['Veo 3.1', 'Kling 4.0', 'Seedance 2.5', 'MAGI-2', 'PixVerse v6', 'Grok Imagine 1.5', 'Start & end frame'],
    },
    arCopy: {
      title: 'فيديو من الصور',
      body: 'أعطِ الرندر إطار بداية أو نهاية أو حركة كاميرا، واحصل على مقطع قصير للعرض التقديمي أو لموبايل العميل.',
      meta: '11 محرك فيديو',
      tags: ['Veo 3.1', 'Kling 4.0', 'Seedance 2.5', 'MAGI-2', 'PixVerse v6', 'Grok Imagine 1.5', 'إطار بداية ونهاية'],
    },
  },
  {
    ar: 'من المجسّم إلى الرندر',
    images: ['/gallery/iso-plan-a.webp', '/gallery/iso-plan-b.webp'],
    en: {
      title: 'Geometry-true renders',
      body: 'FLUX Depth and FLUX Edges follow the exact geometry of a CAD export, a line drawing or a clay render. Study a plan as an isometric cut-away, or a massing model in real light.',
      meta: 'Your geometry, kept',
      tags: ['FLUX Depth', 'FLUX Edges', 'Clay to render', 'Isometric cut-aways', 'Massing studies'],
    },
    arCopy: {
      title: 'رندر يحترم الهندسة',
      body: 'FLUX Depth و FLUX Edges يتبعون الهندسة الدقيقة لملف CAD أو رسم خطي أو رندر كتلة بيضاء. وادرس المخطط كمقطع أيزومتري، أو الكتلة بإضاءة حقيقية.',
      meta: 'هندستك كما هي',
      tags: ['FLUX Depth', 'FLUX Edges', 'من الكتلة إلى الرندر', 'مقاطع أيزومترية', 'دراسة الكتل'],
    },
  },
  {
    ar: 'الكانفس',
    images: ['/screenshots/app/builder-cv.webp', '/gallery/luxury-interior.webp'],
    en: {
      title: 'Canvas & node workflows',
      body: 'Every idea is a node. Branch one source into many directions, run engines side by side, and keep the prompt, engine and result of every step in your project history.',
      meta: 'Reusable workflows',
      tags: ['Node builder', 'Branching', 'Side-by-side', 'Project history', 'Restore workflows'],
    },
    arCopy: {
      title: 'الكانفس والعُقد',
      body: 'كل فكرة عقدة. فرّع المصدر الواحد إلى اتجاهات عديدة، شغّل المحركات جنباً إلى جنب، واحفظ الوصف والمحرك والنتيجة لكل خطوة في سجل المشروع.',
      meta: 'سير عمل قابل لإعادة الاستخدام',
      tags: ['محرر العقد', 'التفريع', 'المقارنة', 'سجل المشروع', 'استرجاع سير العمل'],
    },
  },
];

const copy = {
  en: {
    title: 'What it\nrenders',
    body: 'Five tools on one canvas. One goal: get from the model on your screen to an image the client remembers.',
    beyond: 'One app, every engine',
    beyondSub: 'No subscriptions. Pay per run in credits.',
    cta: 'Download the app',
  },
  ar: {
    title: 'شنو\nيسوّي',
    body: 'خمس أدوات على كانفس واحد. هدف واحد: من المجسّم على شاشتك إلى صورة يتذكرها العميل.',
    beyond: 'برنامج واحد، كل المحركات',
    beyondSub: 'بدون اشتراك. تدفع لكل تشغيل بالكريدت.',
    cta: 'حمّل البرنامج',
  },
};

export function Capabilities() {
  const c = useCopy(copy);
  const isAr = c === copy.ar;

  return (
    <section id="capabilities" className="relative bg-white">
      <Guides />
      <div className="frame relative z-10 grid border-t border-black/[0.07] md:grid-cols-4">
        {/* sticky left column */}
        <div className="pt-20 md:pe-8 md:pt-24">
          <div className="md:sticky md:top-24">
            <Eyebrow en="Capabilities" ar="القدرات" />
            <SplitTitle
              text={c.title}
              className="mt-8 text-[56px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[64px] xl:text-[84px]"
            />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-black/60">{c.body}</p>
            <div className="mt-14 hidden md:block">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em]">{c.beyond}</p>
              <p className="mt-1 text-sm text-black/50">{c.beyondSub}</p>
              <a
                href={LINKS.download}
                className="roll-host nudge mt-6 flex h-12 items-center justify-between bg-[#0b0b0c] px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#e63030]"
              >
                <Roll>{c.cta}</Roll>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* cards */}
        <div className="md:col-span-3">
          {items.map((item, i) => {
            const t = isAr ? item.arCopy : item.en;
            const echo = isAr ? item.en.title : item.ar;
            return (
              <article key={item.ar} className="border-b border-black/[0.07] py-16 md:ps-8 md:pt-24 last:border-b-0">
                <Reveal>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.06em]" dir="ltr">
                    <span>{String(i + 1).padStart(3, '0')}.</span>
                    <span className="text-black/30">/</span>
                    <span className="text-black/40">{echo}</span>
                  </div>
                  <h3 className="mt-4 text-[34px] font-bold leading-none tracking-[-0.04em] md:text-[52px]">{t.title}</h3>
                </Reveal>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {item.images.map((src, k) => (
                    <Reveal key={src} delay={k * 0.08} className="zoom-host">
                      <div className="zoom-frame relative aspect-[4/3] bg-[#f3f3f2]">
                        <img
                          src={src}
                          alt=""
                          loading="lazy"
                          className={`h-full w-full object-cover ${item.drift ? 'drift' : ''} ${src.includes('screenshots') ? 'object-left-top' : ''}`}
                        />
                        {item.drift && (
                          <span className="absolute start-3 top-3 flex items-center gap-1.5 bg-black/70 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e63030]" />
                            {isAr ? 'صورة ← فيديو' : 'Still → clip'}
                          </span>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>

                <Reveal className="mt-8 grid gap-6 lg:grid-cols-2">
                  <div>
                    <p className="max-w-md text-[15px] leading-relaxed text-black/65">{t.body}</p>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{t.meta}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2">
                    {t.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-black/10 px-3 py-1.5 text-[12px] font-semibold transition-colors hover:border-black hover:bg-black hover:text-white"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
