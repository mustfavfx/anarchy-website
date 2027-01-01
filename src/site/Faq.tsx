import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { EASE, Eyebrow, Guides, SplitTitle, useCopy } from './ui';

const copy = {
  en: {
    title: 'Questions',
    body: 'Short answers to what architects ask before they install.',
    items: [
      { q: 'Is there a plan for offices and teams?', a: 'Yes. A Business workspace gives your company one wallet, topped up from $20 with more credits per dollar. Invite your team by email, give each member a budget, and keep company projects in shared cloud space.' },
      { q: 'Is the app free?', a: 'Downloading and using the app is free, and you get 20 free credits to try it, once per computer and valid for 7 days. After that you pay only for what you generate: 10 credits per dollar, from $5, with no subscription.' },
      { q: 'Which 3D software does it work with?', a: '3ds Max, Revit and SketchUp send the active view straight to the canvas through built-in connectors. ArchiCAD views can be imported as images, and AutoCAD is listed on the Integrations page.' },
      { q: 'Which AI engines are inside?', a: '16 image engines, including Nano Banana 2.1 and Pro, GPT Image 2.6, Seedream 5.5, FLUX 3 Image, FLUX Depth and Edges, Kling Image 4.0, Qwen Image 2.1 and Krea 2 Large. 11 video engines, including Veo 3.1, Kling 4.0, Seedance 2.5, MAGI-2, PixVerse v6 and Grok Imagine 1.5. And 4 upscalers, up to 8K. Prices for each are on the Docs page.' },
      { q: 'Do I know the cost before I run something?', a: 'Yes. The app shows the credit cost of a run before you start it, so there are no surprises.' },
      { q: 'Does it change my design?', a: 'Mood presets and edits are written to keep the architecture and change what is around it — light, weather, season, materials or camera. You compare every result against the source.' },
      { q: 'Which operating systems are supported?', a: 'Windows 10 and 11. An internet connection is needed when you generate.' },
    ],
  },
  ar: {
    title: 'أسئلة',
    body: 'أجوبة قصيرة على اللي يسأله المعماري قبل التثبيت.',
    items: [
      { q: 'أكو خطة للمكاتب والفرق؟', a: 'إي. حساب Business يعطي شركتك محفظة وحدة، تنشحن من $20 وبكريدت أكثر لكل دولار. تدعو فريقك بالإيميل، وتحدد ميزانية لكل عضو، ومشاريع الشركة تنحفظ بمساحة سحابية مشتركة.' },
      { q: 'هل البرنامج مجاني؟', a: 'التحميل والاستخدام مجاني، وتاخذ 20 كريدت مجاناً حتى تجرب، مرة وحدة لكل كمبيوتر وصالحة لمدة 7 أيام. بعدها تدفع فقط على اللي تولّده: 10 كريدت لكل دولار، يبدأ من $5، بدون اشتراك.' },
      { q: 'مع أي برامج ثري دي يشتغل؟', a: '3ds Max و Revit و SketchUp ترسل المنظر الحالي مباشرة إلى الكانفس عبر موصلات مدمجة. لقطات ArchiCAD تُستورد كصور، و AutoCAD موجود بصفحة الإضافات.' },
      { q: 'شنو المحركات الموجودة؟', a: '16 محرك صور، منها Nano Banana 2.1 و Pro و GPT Image 2.6 و Seedream 5.5 و FLUX 3 Image و FLUX Depth و Edges و Kling Image 4.0 و Qwen Image 2.1 و Krea 2 Large. و11 محرك فيديو، منها Veo 3.1 و Kling 4.0 و Seedance 2.5 و MAGI-2 و PixVerse v6 و Grok Imagine 1.5. و4 أدوات تكبير حتى 8K. أسعار كل واحد بصفحة الدليل.' },
      { q: 'أعرف الكلفة قبل التشغيل؟', a: 'نعم. البرنامج يعرض كلفة الكريدت قبل ما تبدأ، فما أكو مفاجآت.' },
      { q: 'هل يغيّر تصميمي؟', a: 'الأجواء الجاهزة والتعديلات مكتوبة حتى تحافظ على العمارة وتغيّر اللي حولها — الضوء والطقس والموسم والمواد والكاميرا. وتقارن كل نتيجة بالأصل.' },
      { q: 'على أي نظام يشتغل؟', a: 'ويندوز 10 و 11. تحتاج إنترنت وقت التوليد.' },
    ],
  },
};

export function Faq() {
  const c = useCopy(copy);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-white py-24 md:py-32">
      <Guides />
      <div className="frame relative z-10 grid gap-10 md:grid-cols-4">
        <div className="md:pe-8">
          <div className="md:sticky md:top-24">
            <Eyebrow en="FAQ" ar="الأسئلة" />
            <SplitTitle text={c.title} className="mt-8 text-[52px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[56px] xl:text-[72px]" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-black/60">{c.body}</p>
          </div>
        </div>
        <ol className="border-t border-black/10 md:col-span-3 md:ms-8">
          {c.items.map((item, i) => {
            const on = open === i;
            return (
              <li key={item.q} className="border-b border-black/10">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="group flex w-full items-center gap-6 py-7 text-start"
                >
                  <span className="w-10 flex-none text-[11px] font-bold text-black/35" dir="ltr">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span className="flex-1 text-[20px] font-bold tracking-[-0.02em] transition-colors group-hover:text-[#e63030] md:text-[26px]">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-10 w-10 flex-none place-items-center rounded-full border transition-all duration-500 ${
                      on ? 'rotate-45 border-[#e63030] bg-[#e63030] text-white' : 'border-black/15 group-hover:border-black'
                    }`}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 ps-16 text-[15px] leading-relaxed text-black/60">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
