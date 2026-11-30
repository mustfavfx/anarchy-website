import { Eyebrow, Guides, Reveal, RollingNumber, SplitTitle, useCopy } from './ui';

const copy = {
  en: {
    title: 'Everything\nin one studio',
    body: 'A closer look at the parts of the app you will live in every day.',
    dashTitle: 'Your studio at a glance',
    dashBody: 'Recent projects, presets and favourite engines on the first screen.',
    historyTitle: 'Full history',
    historyBody: 'Every render with its prompt and engine. Search it, star it, run it again.',
    libraryTitle: 'Library',
    libraryBody: 'Sources, results and references in one searchable place.',
    agentTag: 'AI Agent',
    agentTitle: 'Ask in Arabic\nor English.',
    agentBody: 'Talk about your design, compare two canvas images, or send a starter massing script to 3ds Max. Runs on your own Gemini key.',
    connectorsTag: 'Connectors',
    connectors: 'CAD & BIM tools',
    connectorsBody: '3ds Max, Revit, SketchUp, ArchiCAD and AutoCAD.',
    projectsTitle: 'Projects',
    projectsBody: 'Each building in its own project, sources and outputs together.',
  },
  ar: {
    title: 'كل شيء\nبمكتب واحد',
    body: 'نظرة أقرب على أجزاء البرنامج التي ستعيش فيها كل يوم.',
    dashTitle: 'مكتبك بنظرة واحدة',
    dashBody: 'آخر المشاريع والأجواء الجاهزة ومحركاتك المفضلة من أول شاشة.',
    historyTitle: 'سجل كامل',
    historyBody: 'كل رندر مع وصفه ومحركه. ابحث، ثبّت، وأعد التشغيل.',
    libraryTitle: 'المكتبة',
    libraryBody: 'الأصول والنتائج والمراجع في مكان واحد قابل للبحث.',
    agentTag: 'المساعد الذكي',
    agentTitle: 'اسأل بالعربي\nأو بالإنكليزي.',
    agentBody: 'ناقش تصميمك، قارن صورتين من الكانفس، أو أرسل سكربت كتل أولي إلى 3ds Max. يعمل بمفتاح Gemini الخاص بك.',
    connectorsTag: 'الموصلات',
    connectors: 'برامج CAD و BIM',
    connectorsBody: '3ds Max و Revit و SketchUp و ArchiCAD و AutoCAD.',
    projectsTitle: 'المشاريع',
    projectsBody: 'كل مبنى بمشروعه، مع الأصول والنتائج سوية.',
  },
};

function Shot({ src, title, body, className = '' }: { readonly src: string; readonly title: string; readonly body: string; readonly className?: string }) {
  return (
    <article className={`zoom-host flex flex-col overflow-hidden bg-[#f3f3f2] ${className}`}>
      <div className="p-6 md:p-7">
        <h3 className="text-[20px] font-bold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-black/55">{body}</p>
      </div>
      <div className="zoom-frame relative ms-6 min-h-[200px] flex-1 border-s border-t border-black/10 md:ms-7">
        <img src={src} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-left-top" />
      </div>
    </article>
  );
}

export function Toolkit() {
  const c = useCopy(copy);
  return (
    <section id="toolkit" className="relative bg-white py-24 md:py-32">
      <Guides />
      <div className="frame relative z-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Eyebrow en="The app" ar="البرنامج" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-black/60">{c.body}</p>
          </div>
          <SplitTitle text={c.title} className="text-[52px] font-bold leading-[0.92] tracking-[-0.05em] md:col-span-3 md:ps-8 md:text-[84px]" />
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-4 md:grid-rows-[minmax(280px,auto)_minmax(280px,auto)]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <Shot src="/screenshots/app/dashboard.webp" title={c.dashTitle} body={c.dashBody} className="h-full min-h-[420px]" />
          </Reveal>

          <Reveal delay={0.05}>
            <article className="flex h-full min-h-[280px] flex-col justify-between bg-[#0b0b0c] p-7 text-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{c.agentTag}</span>
              <div>
                <h3 className="whitespace-pre-line text-[26px] font-bold leading-[1.05] tracking-[-0.03em]">{c.agentTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{c.agentBody}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="flex h-full min-h-[280px] flex-col justify-between bg-[#e63030] p-7 text-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-white/70">{c.connectorsTag}</span>
              <div>
                <RollingNumber value="05" className="text-[96px] font-bold tracking-[-0.06em]" />
                <p className="mt-2 text-[20px] font-bold tracking-[-0.02em]">{c.connectors}</p>
                <p className="mt-1 text-sm text-white/75">{c.connectorsBody}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.05} className="md:col-span-2">
            <Shot src="/screenshots/app/history.webp" title={c.historyTitle} body={c.historyBody} className="h-full min-h-[320px]" />
          </Reveal>

          <Reveal delay={0.05} className="md:col-span-2">
            <Shot src="/screenshots/app/library.webp" title={c.libraryTitle} body={c.libraryBody} className="h-full min-h-[320px]" />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-2">
            <Shot src="/screenshots/app/projects.webp" title={c.projectsTitle} body={c.projectsBody} className="h-full min-h-[320px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
