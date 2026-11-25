import { GitBranch, History, Library, Plug, Sparkles, FolderKanban } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Reveal, SectionHeading } from './primitives';

type Card = {
  icon: LucideIcon;
  image: string;
  span: string;
  imgPos?: string;
  en: { title: string; body: string };
  ar: { title: string; body: string };
};

// Screenshots live in /public/screenshots so they can be swapped without code changes.
const cards: Card[] = [
  {
    icon: GitBranch,
    image: '/screenshots/app/builder-00151.webp',
    span: 'lg:col-span-4 lg:row-span-2',
    en: {
      title: 'Node builder',
      body: 'Branch one source into many directions. Every node keeps its prompt, engine and result, so you can compare and continue from any of them.',
    },
    ar: {
      title: 'محرر العُقد',
      body: 'فرّع الصورة الواحدة إلى عدة اتجاهات. كل عقدة تحفظ الوصف والمحرك والنتيجة، لتقارن وتكمل من أي منها.',
    },
  },
  {
    icon: Sparkles,
    image: '/screenshots/app/dashboard.webp',
    span: 'lg:col-span-2',
    en: { title: 'Dashboard', body: 'Recent projects, AI usage, templates and your favourite engines at a glance.' },
    ar: { title: 'لوحة التحكم', body: 'آخر المشاريع واستهلاك الذكاء الاصطناعي والقوالب ومحركاتك المفضلة بنظرة واحدة.' },
  },
  {
    icon: History,
    image: '/screenshots/app/history.webp',
    span: 'lg:col-span-2',
    en: { title: 'Full history', body: 'Every render with its prompt and model. Search it, star it, run it again.' },
    ar: { title: 'سجل كامل', body: 'كل رندر مع وصفه والنموذج المستخدم. ابحث، ثبّت، وأعد التشغيل.' },
  },
  {
    icon: FolderKanban,
    image: '/screenshots/app/projects.webp',
    span: 'lg:col-span-2',
    en: { title: 'Projects', body: 'Keep each building in its own project with sources and outputs together.' },
    ar: { title: 'المشاريع', body: 'كل مبنى في مشروعه، مع الصور الأصلية والنتائج معاً.' },
  },
  {
    icon: Library,
    image: '/screenshots/app/library.webp',
    span: 'lg:col-span-2',
    en: { title: 'Library', body: 'Sources, results and references in one searchable place.' },
    ar: { title: 'المكتبة', body: 'الأصول والنتائج والمراجع في مكان واحد قابل للبحث.' },
  },
  {
    icon: Plug,
    image: '/screenshots/app/integrations.webp',
    span: 'lg:col-span-2',
    en: { title: '3ds Max, Revit, SketchUp, ArchiCAD', body: 'Send the active view straight into the builder as a source node.' },
    ar: { title: '3ds Max و Revit و SketchUp و ArchiCAD', body: 'أرسل المنظر الحالي مباشرة إلى المحرر كعقدة مصدر.' },
  },
];

export function FeatureBento() {
  const { lang } = useLanguage();
  const heading =
    lang === 'ar'
      ? { eyebrow: 'البرنامج', title: 'كل شيء في مساحة عمل', accent: 'واحدة.', body: 'من أول لقطة حتى الرندر الذي تسلّمه للعميل، دون مغادرة البرنامج.' }
      : {
          eyebrow: 'The app',
          title: 'Everything in one',
          accent: 'workspace.',
          body: 'From the first viewport capture to the render you send the client, without leaving the app.',
        };

  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-28 lg:py-36">
      <SectionHeading index="02" eyebrow={heading.eyebrow} title={heading.title} accent={heading.accent} body={heading.body} />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[minmax(260px,auto)]">
        {cards.map((card, i) => {
          const Icon = card.icon;
          const big = i === 0;
          return (
            <Reveal key={card.image} delay={0.05 * i} className={`${card.span} ${big ? 'sm:col-span-2' : ''}`}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] transition hover:border-white/20">
                <div className={big ? 'p-7 lg:p-8' : 'p-6'}>
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-anarchy-red/15">
                      <Icon size={16} className="text-anarchy-red" />
                    </span>
                    <h3 className={`font-semibold text-white ${big ? 'text-xl' : 'text-base'}`}>{card[lang].title}</h3>
                  </div>
                  <p className={`mt-3 leading-relaxed text-gray-400 ${big ? 'max-w-lg text-[15px]' : 'text-sm'}`}>
                    {card[lang].body}
                  </p>
                </div>
                <div
                  className={`relative ${big ? 'ms-7 lg:ms-8 min-h-[240px] lg:min-h-0' : 'ms-6 min-h-[180px]'} flex-1 overflow-hidden rounded-ss-xl border-s border-t border-white/10`}
                >
                  <img
                    src={card.image}
                    alt={card[lang].title}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02] ${
                      card.imgPos ?? 'object-left-top'
                    }`}
                  />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
