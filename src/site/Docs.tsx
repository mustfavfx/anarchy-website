import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { imagePrices, packages, PRICES_CHECKED, upscalePrices, veoPrices, videoPrices, type PriceRow } from './docsData';
import { EASE, Eyebrow, Guides, LINKS, Reveal, Roll, scrollToId } from './ui';

const copy = {
  en: {
    title: 'Guide & prices',
    intro: 'How to get started, how a render moves through the app, and what every engine costs in credits.',
    nav: [
      { id: 'start', label: 'Getting started' },
      { id: 'workflow', label: 'Workflow' },
      { id: 'prices', label: 'Engine prices' },
      { id: 'credits', label: 'Credits' },
      { id: 'help', label: 'Help' },
    ],
    start: [
      { title: 'Download', body: 'Get the latest Windows installer and run it. The app updates itself when a new version is out.' },
      { title: 'System', body: 'Windows 10 or 11, 64-bit. 8 GB RAM (16 GB recommended). Internet is needed when you generate.' },
      { title: 'Connect', body: 'Open Integrations to connect 3ds Max, Revit, SketchUp, ArchiCAD or AutoCAD, then send the active view to the canvas.' },
    ],
    download: 'Download for Windows',
    workflow: [
      { title: 'Bring in a view', body: 'Send it from your 3D software, or drop any render, screenshot or sketch on the canvas.' },
      { title: 'Branch', body: 'Pick a preset or write a prompt. Each direction becomes its own node.' },
      { title: 'Generate', body: 'Choose an engine per branch. The credit cost is shown before you run.' },
      { title: 'Refine & deliver', body: 'Mask, extend, upscale and export. Everything is saved to the project history.' },
    ],
    pricesTitle: 'Engine prices',
    pricesBody: 'Credits for one image, one second of video, or one upscale. The app always shows the exact cost before you run, including your chosen size and references.',
    tabs: { image: 'Image', video: 'Video', upscale: 'Upscale' },
    perImage: 'credits per image',
    perSecond: 'credits per second of video',
    perClip: 'credits per clip (4, 6 or 8 s, sound included)',
    perRun: 'credits per upscale',
    engine: 'Engine',
    options: 'Setting · credits',
    creditsTitle: 'Credits',
    creditsBody: 'You get 20 free trial credits, once per computer and valid for 7 days. They work with every image engine and three video engines: Pruna P-Video, Grok Imagine and MiniMax H3 Lite. After that there is no subscription: top up from inside the app by card (Stripe), 10 credits per dollar, plus a bonus on larger amounts. For a team, a Business workspace holds one company wallet (from $20, with more credits per dollar, plus 100 MB per dollar of cloud space for company projects, kept for 12 months) and lets you invite members and give each one a budget.',
    custom: 'Custom amount from $5: 5% bonus from $5, 7.5% from $20, 10% from $50, 15% from $100, 25% from $1,000.',
    credits: 'credits',
    helpTitle: 'Help',
    helpBody: 'Questions, bugs or ideas — write to us.',
  },
  ar: {
    title: 'الدليل والأسعار',
    intro: 'كيف تبدأ، وكيف يمشي الرندر داخل البرنامج، وكم يكلّف كل محرك بالكريدت.',
    nav: [
      { id: 'start', label: 'البداية' },
      { id: 'workflow', label: 'طريقة العمل' },
      { id: 'prices', label: 'أسعار المحركات' },
      { id: 'credits', label: 'الكريدت' },
      { id: 'help', label: 'المساعدة' },
    ],
    start: [
      { title: 'التحميل', body: 'نزّل آخر نسخة ويندوز وشغّلها. البرنامج يحدّث نفسه من تطلع نسخة جديدة.' },
      { title: 'النظام', body: 'ويندوز 10 أو 11، 64 بت. 8 جيجا رام (ويفضّل 16). تحتاج إنترنت وقت التوليد.' },
      { title: 'الربط', body: 'افتح صفحة الإضافات واربط 3ds Max أو Revit أو SketchUp أو ArchiCAD أو AutoCAD، وبعدها أرسل المنظر الحالي إلى الكانفس.' },
    ],
    download: 'تحميل لويندوز',
    workflow: [
      { title: 'أحضر لقطة', body: 'أرسلها من برنامج الثري دي، أو اسحب أي رندر أو لقطة أو سكتش إلى الكانفس.' },
      { title: 'فرّع', body: 'اختر جواً جاهزاً أو اكتب وصفك. كل اتجاه يصير عقدة مستقلة.' },
      { title: 'ولّد', body: 'اختر محركاً لكل فرع. كلفة الكريدت تظهر قبل التشغيل.' },
      { title: 'عدّل وسلّم', body: 'قناع، توسيع، تكبير وتصدير. كل شيء يُحفظ في سجل المشروع.' },
    ],
    pricesTitle: 'أسعار المحركات',
    pricesBody: 'الكريدت لصورة وحدة، أو ثانية فيديو، أو عملية تكبير. البرنامج دائماً يعرض الكلفة الدقيقة قبل التشغيل، حسب الحجم والمراجع اللي تختارها.',
    tabs: { image: 'صور', video: 'فيديو', upscale: 'تكبير' },
    perImage: 'كريدت لكل صورة',
    perSecond: 'كريدت لكل ثانية فيديو',
    perClip: 'كريدت لكل مقطع (4 أو 6 أو 8 ثوانٍ، مع الصوت)',
    perRun: 'كريدت لكل تكبير',
    engine: 'المحرك',
    options: 'الإعداد · الكريدت',
    creditsTitle: 'الكريدت',
    creditsBody: 'تاخذ 20 كريدت تجربة مجاناً، مرة وحدة لكل كمبيوتر وصالحة لمدة 7 أيام. تشتغل على كل محركات الصور وثلاث محركات فيديو: Pruna P-Video و Grok Imagine و MiniMax H3 Lite. بعدها ماكو اشتراك: اشحن من داخل البرنامج بالبطاقة (Stripe)، 10 كريدت لكل دولار، مع هدية على المبالغ الأكبر. وللفرق، حساب Business يعطي محفظة وحدة للشركة (يبدأ من $20، بكريدت أكثر لكل دولار ويا 100 ميغابايت لكل دولار مساحة سحابية لمشاريع الشركة تبقى 12 شهر)، وتكدر تدعو الأعضاء وتحدد ميزانية لكل واحد.',
    custom: 'مبلغ مخصص يبدأ من $5: هدية 5% من $5، و7.5% من $20، و10% من $50، و15% من $100، و25% من $1,000.',
    credits: 'كريدت',
    helpTitle: 'المساعدة',
    helpBody: 'أسئلة أو مشاكل أو أفكار — راسلنا.',
  },
};

type Tab = 'image' | 'video' | 'upscale';

function fmt(n: number) {
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

function PriceTable({ rows, unit, lang }: { readonly rows: PriceRow[]; readonly unit: string; readonly lang: 'en' | 'ar' }) {
  const c = copy[lang];
  return (
    <div>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.06em] text-black/45">{unit}</p>
      <div className="border-t border-black/10">
        <div className="hidden grid-cols-[1.1fr_2fr] gap-6 border-b border-black/10 py-3 text-[11px] font-bold uppercase tracking-[0.06em] text-black/40 md:grid">
          <span>{c.engine}</span>
          <span>{c.options}</span>
        </div>
        {rows.map((r) => (
          <div key={r.engine} className="grid gap-3 border-b border-black/10 py-5 md:grid-cols-[1.1fr_2fr] md:gap-6">
            <div dir="ltr" className="text-start rtl:text-end">
              <p className="text-[17px] font-bold tracking-[-0.01em]">{r.engine}</p>
              <p className="text-[12px] text-black/45">{r.maker}</p>
            </div>
            <div>
              <ul className="flex flex-wrap gap-2">
                {r.options.map(([label, credits]) => (
                  <li key={label} dir="ltr" className="flex items-center overflow-hidden border border-black/10 text-[13px]">
                    <span className="bg-[#f3f3f2] px-2.5 py-1.5 font-semibold text-black/60">{label}</span>
                    <span className="px-2.5 py-1.5 font-bold">{fmt(credits)}</span>
                  </li>
                ))}
              </ul>
              {(lang === 'ar' ? r.noteAr : r.noteEn) && <p className="mt-2 text-[13px] text-black/50">{lang === 'ar' ? r.noteAr : r.noteEn}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DocsPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  const [tab, setTab] = useState<Tab>('image');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${c.title} — Anarchy AI`;
  }, [c.title]);

  return (
    <main className="site relative bg-white pt-14">
      <Guides />
      <div className="frame relative z-10">
        {/* header */}
        <header className="grid gap-8 border-b border-black/10 pb-12 pt-20 md:grid-cols-4 md:pt-28">
          <div>
            <Eyebrow en="Docs" ar="الدليل" />
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.06em] text-black/45">{PRICES_CHECKED[lang]}</p>
          </div>
          <div className="md:col-span-3 md:ps-8">
            <Reveal>
              <h1 className="text-[52px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[96px]">{c.title}</h1>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-black/60">{c.intro}</p>
            </Reveal>
            <nav className="mt-10 flex flex-wrap gap-2">
              {c.nav.map((n) => (
                <button
                  key={n.id}
                  onClick={() => scrollToId(n.id)}
                  className="roll-host rounded-full bg-[#f3f3f2] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.04em] text-black/60 transition-colors hover:bg-[#0b0b0c] hover:text-white"
                >
                  <Roll>{n.label}</Roll>
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* getting started */}
        <section id="start" className="scroll-mt-16 border-b border-black/10 py-16 md:py-20">
          <div className="grid gap-px bg-black/10 md:grid-cols-3">
            {c.start.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} y={16} className="bg-white">
                <div className="flex h-full flex-col p-7 md:p-9">
                  <span className="text-[11px] font-bold text-[#e63030]" dir="ltr">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <h2 className="mt-6 text-[28px] font-bold tracking-[-0.03em]">{s.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-black/60">{s.body}</p>
                  {i === 0 && (
                    <a
                      href={LINKS.download}
                      className="roll-host nudge mt-8 flex h-12 items-center justify-between bg-[#0b0b0c] px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#e63030]"
                    >
                      <span className="flex items-center gap-2">
                        <Download size={15} />
                        <Roll>{c.download}</Roll>
                      </span>
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* workflow */}
        <section id="workflow" className="scroll-mt-16 grid gap-10 border-b border-black/10 py-16 md:grid-cols-4 md:py-20">
          <h2 className="text-[40px] font-bold leading-none tracking-[-0.04em]">{c.nav[1].label}</h2>
          <ol className="grid gap-8 sm:grid-cols-2 md:col-span-3 md:ps-8">
            {c.workflow.map((w, i) => (
              <li key={w.title} className="flex gap-5">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[#0b0b0c] text-[12px] font-bold text-white" dir="ltr">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[19px] font-bold tracking-[-0.02em]">{w.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-black/60">{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* prices */}
        <section id="prices" className="scroll-mt-16 grid gap-10 border-b border-black/10 py-16 md:grid-cols-4 md:py-20">
          <div className="md:pe-8">
            <h2 className="text-[40px] font-bold leading-none tracking-[-0.04em]">{c.pricesTitle}</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-black/60">{c.pricesBody}</p>
          </div>
          <div className="md:col-span-3 md:ps-8">
            <div className="mb-8 flex w-fit items-center gap-1 rounded-full bg-[#f3f3f2] p-1 text-[12px] font-bold uppercase tracking-[0.04em]">
              {(['image', 'video', 'upscale'] as Tab[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`relative rounded-full px-5 py-2.5 transition-colors ${tab === k ? 'text-white' : 'text-black/60 hover:text-black'}`}
                >
                  {tab === k && <motion.span layoutId="docs-tab" className="absolute inset-0 rounded-full bg-[#0b0b0c]" transition={{ duration: 0.45, ease: EASE }} />}
                  <span className="relative">{c.tabs[k]}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="space-y-12"
              >
                {tab === 'image' && <PriceTable rows={imagePrices} unit={c.perImage} lang={lang} />}
                {tab === 'video' && (
                  <>
                    <PriceTable rows={veoPrices} unit={c.perClip} lang={lang} />
                    <PriceTable rows={videoPrices} unit={c.perSecond} lang={lang} />
                  </>
                )}
                {tab === 'upscale' && <PriceTable rows={upscalePrices} unit={c.perRun} lang={lang} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* credits */}
        <section id="credits" className="scroll-mt-16 grid gap-10 border-b border-black/10 py-16 md:grid-cols-4 md:py-20">
          <div className="md:pe-8">
            <h2 className="text-[40px] font-bold leading-none tracking-[-0.04em]">{c.creditsTitle}</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-black/60">{c.creditsBody}</p>
          </div>
          <div className="md:col-span-3 md:ps-8">
            <div className="grid gap-px bg-black/10 sm:grid-cols-3 lg:grid-cols-5">
              {packages.map(([usd, credits]) => (
                <div key={usd} className="bg-white p-6">
                  <p className="text-[36px] font-bold tracking-[-0.04em]" dir="ltr">
                    ${usd.toLocaleString('en-US')}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold">
                    <span dir="ltr">{credits.toLocaleString('en-US')}</span> {c.credits}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 border-s-2 border-[#e63030] ps-4 text-[15px] leading-relaxed">{c.custom}</p>
          </div>
        </section>

        {/* help */}
        <section id="help" className="scroll-mt-16 grid gap-10 py-16 md:grid-cols-4 md:py-20">
          <div className="md:pe-8">
            <h2 className="text-[40px] font-bold leading-none tracking-[-0.04em]">{c.helpTitle}</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-black/60">{c.helpBody}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 md:col-span-3 md:ps-8">
            <a href={`mailto:${LINKS.email}`} className="flex min-h-[40px] items-center text-[22px] font-bold tracking-[-0.02em] hover:text-[#e63030]" dir="ltr">
              {LINKS.email}
            </a>
            {[
              { label: 'Instagram', href: LINKS.instagram },
              { label: 'Telegram', href: LINKS.telegram },
            ].map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="roll-host flex min-h-[40px] items-center gap-1 text-[13px] font-bold uppercase tracking-[0.04em]">
                <Roll>{l.label}</Roll>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
