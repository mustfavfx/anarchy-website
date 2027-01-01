import { ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { disclaimer, LAST_UPDATED, privacy, summary, terms, type Block, type LegalDoc } from './legalContent';
import { Eyebrow, Guides, LINKS, Reveal, Roll } from './ui';

type Kind = 'privacy' | 'terms' | 'disclaimer';

const docs: Record<Kind, typeof privacy> = { privacy, terms, disclaimer };

const tabs: { kind: Kind; to: string; en: string; ar: string }[] = [
  { kind: 'privacy', to: '/privacy', en: 'Privacy Policy', ar: 'الخصوصية' },
  { kind: 'terms', to: '/terms', en: 'Terms of Use', ar: 'الشروط' },
  { kind: 'disclaimer', to: '/disclaimer', en: 'Disclaimer', ar: 'إخلاء المسؤولية' },
];

const anchor = (num: string) => `s-${num.replace('.', '-')}`;

function Section({ block }: { readonly block: Block }) {
  return (
    <section id={anchor(block.num)} className="scroll-mt-24 border-t border-black/10 py-10">
      <div className="flex items-baseline gap-5">
        <span className="w-12 flex-none text-[12px] font-bold text-[#e63030]" dir="ltr">
          {block.num}
        </span>
        <h2 className="text-[24px] font-bold tracking-[-0.03em] md:text-[30px]">{block.title}</h2>
      </div>
      <div className="mt-5 max-w-2xl space-y-4 ps-[68px] text-[15px] leading-relaxed text-black/70">
        {block.boxTitle && (
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0b0b0c]">{block.boxTitle}</p>
        )}
        {block.body?.map((p) => <p key={p}>{p}</p>)}
        {block.list && (
          <ul className="space-y-2">
            {block.list.map((li) => (
              <li key={li} className="flex gap-3">
                <span className="mt-[9px] h-1.5 w-1.5 flex-none bg-[#e63030]" />
                {li}
              </li>
            ))}
          </ul>
        )}
        {block.yes && (
          <ul className="grid gap-2 sm:grid-cols-2">
            {block.yes.map((li) => (
              <li key={li} className="flex items-center gap-3 bg-[#f3f3f2] px-4 py-3 text-[#0b0b0c]">
                <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#0b0b0c] text-white">
                  <Check size={11} strokeWidth={3} />
                </span>
                {li}
              </li>
            ))}
          </ul>
        )}
        {block.no && (
          <ul className="grid gap-2 sm:grid-cols-2">
            {block.no.map((li) => (
              <li key={li} className="flex items-center gap-3 border border-black/10 px-4 py-3 text-[#0b0b0c]">
                <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#e63030] text-white">
                  <X size={11} strokeWidth={3} />
                </span>
                {li}
              </li>
            ))}
          </ul>
        )}
        {block.after?.map((p) => (
          <p key={p} className="border-s-2 border-[#e63030] ps-4 text-[#0b0b0c]">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

function LegalPage({ kind }: { readonly kind: Kind }) {
  const { lang } = useLanguage();
  const doc: LegalDoc = docs[kind][lang];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${doc.title} — Anarchy AI`;
  }, [doc.title]);

  const contact = [
    { label: 'Instagram', href: LINKS.instagram },
    { label: 'Telegram', href: LINKS.telegram },
    { label: lang === 'ar' ? 'الموقع' : 'Website', href: 'https://anarchy.lat/' },
    { label: LINKS.email, href: `mailto:${LINKS.email}` },
  ];

  return (
    <main className="site relative bg-white pt-14">
      <Guides />
      <div className="frame relative z-10">
        <header className="grid gap-8 border-b border-black/10 pb-12 pt-20 md:grid-cols-4 md:pt-28">
          <div>
            <Eyebrow en="Legal" ar="قانوني" />
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.06em] text-black/45">{LAST_UPDATED[kind][lang]}</p>
          </div>
          <div className="md:col-span-3 md:ps-8">
            <Reveal>
              <h1 className="text-[52px] font-bold leading-[0.92] tracking-[-0.05em] md:text-[96px]">{doc.title}</h1>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-black/60">{doc.intro}</p>
            </Reveal>
            <nav className="mt-10 flex flex-wrap gap-2" aria-label={lang === 'ar' ? 'الصفحات القانونية' : 'Legal pages'}>
              {tabs.map((t) => (
                <NavLink
                  key={t.kind}
                  to={t.to}
                  className={({ isActive }) =>
                    `roll-host rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.04em] transition-colors ${
                      isActive ? 'bg-[#0b0b0c] text-white' : 'bg-[#f3f3f2] text-black/60 hover:text-black'
                    }`
                  }
                >
                  <Roll>{lang === 'ar' ? t.ar : t.en}</Roll>
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <div className="grid gap-10 pb-24 md:grid-cols-4">
          <aside className="hidden pt-10 md:block md:pe-8">
            <ol className="sticky top-24 space-y-1.5">
              {doc.blocks.map((b) => (
                <li key={b.num}>
                  <a href={`#${anchor(b.num)}`} className="roll-host flex min-h-[28px] items-center gap-3 text-[13px] font-semibold text-black/55 hover:text-black">
                    <span className="w-9 flex-none text-[11px] font-bold text-black/35" dir="ltr">
                      {b.num}
                    </span>
                    <Roll>{b.title}</Roll>
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="md:col-span-3 md:ps-8">
            {doc.blocks.map((b) => (
              <Section key={b.num} block={b} />
            ))}

            <section className="mt-6 bg-[#0b0b0c] p-8 text-white md:p-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{lang === 'ar' ? 'الخلاصة' : 'Summary'}</p>
              <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {summary[lang].map((s) => (
                  <li key={s} className="flex gap-3 text-[15px]">
                    <span className="mt-[9px] h-1.5 w-1.5 flex-none bg-[#e63030]" />
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-3 bg-[#f3f3f2] px-8 py-6 md:px-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-black/45">{lang === 'ar' ? 'تواصل' : 'Contact'}</span>
              {contact.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="roll-host flex min-h-[40px] items-center gap-1 text-[13px] font-bold"
                  dir="ltr"
                >
                  <Roll>{c.label}</Roll>
                  {c.href.startsWith('http') && <ArrowUpRight size={13} />}
                </a>
              ))}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export const PrivacyPage = () => <LegalPage kind="privacy" />;
export const TermsPage = () => <LegalPage kind="terms" />;
export const DisclaimerPage = () => <LegalPage kind="disclaimer" />;
