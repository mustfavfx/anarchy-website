import { useLanguage } from '../../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { SectionHeading } from './primitives';

const steps = {
  en: [
    {
      title: 'Bring in your view',
      body: 'Send the view from the 3ds Max, Revit or SketchUp connector, import from ArchiCAD, or drop any screenshot onto the canvas.',
    },
    {
      title: 'Branch and generate',
      body: 'Pick moods or write a prompt, choose engines, and run every branch in parallel. Compare results node by node.',
    },
    {
      title: 'Refine and deliver',
      body: 'Mask and edit details, upscale the winner, and export client-ready images. Everything lands in your project and history.',
    },
  ],
  ar: [
    { title: 'أحضر منظرك', body: 'أرسل المنظر من موصل 3ds Max أو Revit أو SketchUp، أو استورد من ArchiCAD، أو اسحب أي لقطة إلى المساحة.' },
    { title: 'فرّع وولّد', body: 'اختر الأجواء أو اكتب وصفاً، حدّد المحركات، وشغّل كل الفروع معاً. قارن النتائج عقدة بعقدة.' },
    { title: 'عدّل وسلّم', body: 'عدّل التفاصيل بالقناع، كبّر أفضل نتيجة، وصدّر صوراً جاهزة للعميل. كل شيء يُحفظ في المشروع والسجل.' },
  ],
};

export function HowItWorks() {
  const { lang } = useLanguage();
  const heading =
    lang === 'ar'
      ? { eyebrow: 'كيف يعمل', title: 'من لقطة شاشة إلى رندر نهائي،', accent: 'بثلاث خطوات.' }
      : { eyebrow: 'How it works', title: 'From viewport to final render,', accent: 'in three steps.' };

  return (
    <section id="workflow" className="relative border-y border-white/[0.06] bg-[#0c0c0f]">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:py-32">
        <SectionHeading index="03" eyebrow={heading.eyebrow} title={heading.title} accent={heading.accent} />

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps[lang].map((s, i) => (
            <motion.li
              key={s.title}
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="flex items-center gap-4">
                  <span className="font-display text-6xl leading-none text-anarchy-red" dir="ltr">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r rtl:bg-gradient-to-l from-white/20 to-transparent" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-400">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
