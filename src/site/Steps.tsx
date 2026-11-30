import { useState } from 'react';
import { Eyebrow, Guides, Reveal, SplitTitle, useCopy } from './ui';

const copy = {
  en: {
    title: 'From view\nto render',
    body: 'From the active view in your 3D software to an image you can send — four steps, one canvas.',
    quote: 'Start from what you already modelled. Anarchy keeps your design and changes everything around it.',
    steps: [
      { tag: 'Capture', title: 'Bring in\nyour view', body: 'Send the active view from 3ds Max, Revit or SketchUp, import from ArchiCAD, or drop any screenshot or sketch onto the canvas.' },
      { tag: 'Branch', title: 'Branch\nthe idea', body: 'Pick mood presets or write a prompt. Every direction becomes its own node, so nothing gets overwritten.' },
      { tag: 'Generate', title: 'Run every\nengine', body: 'Send branches to different engines at once and compare the results side by side. You see the credit cost before you run.' },
      { tag: 'Deliver', title: 'Refine\nand deliver', body: 'Mask and fix details, extend the frame, upscale the winner and export. Everything lands in the project history.' },
    ],
  },
  ar: {
    title: 'من اللقطة\nإلى الرندر',
    body: 'من المنظر الحالي في برنامجك إلى صورة جاهزة للإرسال — أربع خطوات، كانفس واحد.',
    quote: 'ابدأ مما صمّمته أصلاً. Anarchy يحافظ على تصميمك ويغيّر كل شيء حوله.',
    steps: [
      { tag: 'التقاط', title: 'أحضر\nمنظرك', body: 'أرسل المنظر الحالي من 3ds Max أو Revit أو SketchUp، أو استورد من ArchiCAD، أو اسحب أي لقطة أو سكتش إلى الكانفس.' },
      { tag: 'تفريع', title: 'فرّع\nالفكرة', body: 'اختر الأجواء الجاهزة أو اكتب وصفك. كل اتجاه يصير عقدة مستقلة، فلا شيء يُمسح.' },
      { tag: 'توليد', title: 'شغّل كل\nالمحركات', body: 'أرسل الفروع لمحركات مختلفة بنفس الوقت وقارن النتائج جنباً إلى جنب. تشوف كلفة الكريدت قبل التشغيل.' },
      { tag: 'تسليم', title: 'عدّل\nوسلّم', body: 'صحّح التفاصيل بالقناع، وسّع الإطار، كبّر أفضل نتيجة وصدّرها. كل شيء يُحفظ في سجل المشروع.' },
    ],
  },
};

export function Steps() {
  const c = useCopy(copy);
  const [active, setActive] = useState(0);

  return (
    <section id="workflow" className="relative bg-white">
      <Guides />
      <div className="frame relative z-10 grid md:grid-cols-4">
        <div className="flex flex-col justify-between pb-10 pt-24 md:pe-8 md:pb-24 md:pt-32">
          <div>
            <Eyebrow en="Workflow" ar="طريقة العمل" />
            <SplitTitle text={c.title} className="mt-8 text-[52px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[60px] xl:text-[76px]" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-black/60">{c.body}</p>
          </div>
          <Reveal className="mt-14">
            <div className="zoom-host">
              <div className="zoom-frame aspect-[16/10]">
                <img src="/gallery/classic-portrait.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
            <p className="mt-4 text-[17px] font-semibold leading-snug tracking-[-0.01em]">{c.quote}</p>
          </Reveal>
        </div>

        <div className="grid gap-px border-black/[0.07] bg-black/[0.07] sm:grid-cols-2 md:col-span-3 md:my-24 md:ms-8 md:border">
          {c.steps.map((s, i) => {
            const on = i === active;
            return (
              <Reveal key={s.tag} delay={i * 0.06} y={20}>
                <article
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  tabIndex={0}
                  className={`flex h-full min-h-[340px] flex-col justify-between p-7 outline-none transition-colors duration-500 md:min-h-[420px] md:p-9 ${
                    on ? 'bg-[#0b0b0c] text-white' : 'bg-white text-[#0b0b0c]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full text-[12px] font-bold transition-colors duration-500 ${
                        on ? 'bg-[#e63030] text-white' : 'bg-[#f3f3f2]'
                      }`}
                      dir="ltr"
                    >
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em]">{s.tag}</span>
                  </div>
                  <div>
                    <h3 className="whitespace-pre-line text-[30px] font-bold leading-[1] tracking-[-0.04em] md:text-[36px]">{s.title}</h3>
                    <p className={`mt-4 max-w-sm text-[15px] leading-relaxed ${on ? 'text-white/65' : 'text-black/55'}`}>{s.body}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
