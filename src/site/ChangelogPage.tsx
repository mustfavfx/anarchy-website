import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { CHANGELOG_DATA, type ChangelogFeature } from './changelogData';
import { EASE, Eyebrow, Guides, LINKS, Reveal, Roll } from './ui';

type Filter = 'all' | ChangelogFeature['type'];

const copy = {
  en: {
    title: "What's new",
    intro: 'Every release of Anarchy AI, as shown inside the app. The app updates itself when a new version is out.',
    latest: 'Latest release',
    download: 'Download the latest',
    filters: { all: 'All', feature: 'New', improvement: 'Improved', fix: 'Fixed' } as Record<Filter, string>,
    tag: { feature: 'New', improvement: 'Improved', fix: 'Fixed' } as Record<ChangelogFeature['type'], string>,
    releases: 'releases',
    changes: 'changes',
    more: 'Show older releases',
    nothing: 'No changes of this kind in this period.',
    englishNote: '',
  },
  ar: {
    title: 'الجديد',
    intro: 'كل إصدارات Anarchy AI، مثل ما تظهر داخل البرنامج. البرنامج يحدّث نفسه من تطلع نسخة جديدة.',
    latest: 'آخر إصدار',
    download: 'حمّل آخر نسخة',
    filters: { all: 'الكل', feature: 'جديد', improvement: 'تحسين', fix: 'إصلاح' } as Record<Filter, string>,
    tag: { feature: 'جديد', improvement: 'تحسين', fix: 'إصلاح' } as Record<ChangelogFeature['type'], string>,
    releases: 'إصدار',
    changes: 'تغيير',
    more: 'عرض الإصدارات الأقدم',
    nothing: 'ما أكو تغييرات من هذا النوع بهذه الفترة.',
    englishNote: 'ملاحظات الإصدارات مكتوبة بالإنكليزية، مثل ما تظهر داخل البرنامج.',
  },
};

const tagStyle: Record<ChangelogFeature['type'], string> = {
  feature: 'bg-[#e63030] text-white',
  improvement: 'bg-[#0b0b0c] text-white',
  fix: 'border border-black/15 text-black/70',
};

const PAGE = 8;

export function ChangelogPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  const [filter, setFilter] = useState<Filter>('all');
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${copy.en.title} — Anarchy AI`;
  }, []);

  const latest = CHANGELOG_DATA[0];
  const total = useMemo(() => CHANGELOG_DATA.reduce((n, v) => n + v.features.length, 0), []);
  const releases = useMemo(
    () =>
      CHANGELOG_DATA.map((v) => ({ ...v, items: filter === 'all' ? v.features : v.features.filter((f) => f.type === filter) })).filter(
        (v) => v.items.length > 0,
      ),
    [filter],
  );
  const visible = releases.slice(0, shown);

  return (
    <main className="site relative bg-white pt-14">
      <Guides />
      <div className="frame relative z-10">
        {/* header */}
        <header className="grid gap-8 border-b border-black/10 pb-12 pt-20 md:grid-cols-4 md:pt-28">
          <div>
            <Eyebrow en="Changelog" ar="سجل التحديثات" />
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.06em] text-black/45">
              <span dir="ltr">{CHANGELOG_DATA.length}</span> {c.releases} · <span dir="ltr">{total}</span> {c.changes}
            </p>
          </div>
          <div className="md:col-span-3 md:ps-8">
            <Reveal>
              <h1 className="text-[56px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[110px]">{c.title}</h1>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-black/60">{c.intro}</p>
            </Reveal>

            {/* latest release card */}
            <Reveal delay={0.1} className="mt-10">
              <div className="flex flex-col gap-6 bg-[#0b0b0c] p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{c.latest}</p>
                  <p className="mt-2 text-[40px] font-bold leading-none tracking-[-0.04em]" dir="ltr">
                    {latest.version}
                  </p>
                  <p className="mt-2 text-sm text-white/55" dir="ltr">
                    {latest.date}
                  </p>
                </div>
                <a
                  href={LINKS.download}
                  className="roll-host nudge flex h-12 items-center justify-between gap-6 bg-[#e63030] px-5 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors hover:bg-white hover:text-[#0b0b0c] md:min-w-[280px]"
                >
                  <span className="flex items-center gap-2">
                    <Download size={15} />
                    <Roll>{c.download}</Roll>
                  </span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </header>

        {/* filters */}
        <div className="sticky top-14 z-20 -mx-5 border-b border-black/10 bg-white/95 px-5 py-3 backdrop-blur md:-mx-10 md:px-10">
          <div className="flex flex-wrap items-center gap-2 md:ms-[25%] md:ps-8">
            {(Object.keys(c.filters) as Filter[]).map((k) => (
              <button
                key={k}
                onClick={() => {
                  setFilter(k);
                  setShown(PAGE);
                }}
                className={`relative min-h-[40px] rounded-full px-5 text-[12px] font-bold uppercase tracking-[0.04em] transition-colors ${
                  filter === k ? 'text-white' : 'text-black/60 hover:text-black'
                }`}
              >
                {filter === k && <motion.span layoutId="cl-filter" className="absolute inset-0 rounded-full bg-[#0b0b0c]" transition={{ duration: 0.45, ease: EASE }} />}
                <span className="relative">{c.filters[k]}</span>
              </button>
            ))}
            {c.englishNote && <span className="ms-auto hidden text-[12px] text-black/45 lg:block">{c.englishNote}</span>}
          </div>
        </div>
        {c.englishNote && <p className="pt-4 text-[12px] text-black/45 lg:hidden">{c.englishNote}</p>}

        {/* timeline */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.ol
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="pb-16"
          >
            {visible.map((v) => (
              <li key={v.version} className="grid gap-6 border-b border-black/10 py-10 md:grid-cols-4 md:py-14">
                <div className="md:pe-8">
                  <div className="md:sticky md:top-32" dir="ltr">
                    <p className="text-start text-[32px] font-bold leading-none tracking-[-0.04em] rtl:text-end md:text-[40px]">{v.version}</p>
                    <p className="mt-2 text-start text-sm text-black/50 rtl:text-end">{v.date}</p>
                    {v.status === 'current' && (
                      <span className="mt-3 inline-block rounded-full bg-[#e63030] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-white">
                        {c.latest}
                      </span>
                    )}
                  </div>
                </div>
                <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 md:col-span-3 md:ps-8" dir="ltr">
                  {v.items.map((f) => (
                    <li key={f.title} className="text-start">
                      <span className={`inline-block px-2 py-[3px] text-[11px] font-bold uppercase tracking-[0.06em] ${tagStyle[f.type]}`}>
                        {c.tag[f.type]}
                      </span>
                      <p className="mt-3 text-[18px] font-bold leading-snug tracking-[-0.02em]">{f.title}</p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-black/60">{f.description}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            {releases.length === 0 && <li className="py-16 text-black/50">{c.nothing}</li>}
          </motion.ol>
        </AnimatePresence>

        {shown < releases.length && (
          <div className="flex justify-center pb-24">
            <button
              onClick={() => setShown((n) => n + PAGE)}
              className="roll-host flex h-12 items-center gap-3 rounded-full border border-black/15 px-7 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors hover:border-black hover:bg-black hover:text-white"
            >
              <Roll>{c.more}</Roll>
              <span className="text-black/40" dir="ltr">
                {releases.length - shown}
              </span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
