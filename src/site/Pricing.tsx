import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { EASE, Eyebrow, Guides, LINKS, Reveal, Roll, RollingNumber, SplitTitle, useCopy } from './ui';

/** Same rules as the app's checkout: 10 credits per dollar, bonus by amount. */
export function creditsFor(usd: number) {
  const base = Math.floor(usd * 10);
  const tiers: [number, number][] = [
    [1000, 0.25],
    [100, 0.15],
    [50, 0.1],
    [20, 0.075],
    [5, 0.05],
  ];
  const pct = tiers.find(([min]) => usd >= min)?.[1] ?? 0;
  const bonus = Math.floor(base * pct);
  return { base, bonus, total: base + bonus };
}

const plans = [
  { usd: 10, echoEn: 'Try it', echoAr: 'للتجربة' },
  { usd: 50, echoEn: 'Studio', echoAr: 'للمكتب', popular: true },
  { usd: 100, echoEn: 'Office', echoAr: 'للشركة' },
];

const copy = {
  en: {
    title: 'Credits',
    body: 'No subscription and no monthly fee. Top up when you need to and spend credits only on what you run.',
    packages: 'Packages',
    custom: 'Custom amount',
    popular: 'Popular',
    credits: 'credits',
    oneTime: 'one-time',
    included: "What's included",
    bonus: (n: number) => `+${n.toLocaleString()} bonus credits`,
    features: ['Every image, video and upscale engine', 'Cost shown before every run', 'Projects, history and library'],
    cta: 'Download & top up',
    more: 'Also available',
    note: 'Paid by card through Stripe inside the app.',
    customTitle: 'Pick any amount from $5',
    customLabel: 'You get',
    noHidden: 'No hidden fees',
    trialTitle: 'free credits to start',
    trialBody: 'Get 20 credits to try the app, once per computer and valid for 7 days. They work with every image engine and three of the video engines.',
  },
  ar: {
    title: 'الكريدت',
    body: 'بدون اشتراك وبدون رسوم شهرية. اشحن وقت ما تحتاج، وادفع الكريدت فقط على اللي تشغّله.',
    packages: 'الباقات',
    custom: 'مبلغ مخصص',
    popular: 'الأكثر طلباً',
    credits: 'كريدت',
    oneTime: 'دفعة واحدة',
    included: 'شنو يشمل',
    bonus: (n: number) => `+${n.toLocaleString()} كريدت هدية`,
    features: ['كل محركات الصور والفيديو والتكبير', 'تشوف الكلفة قبل كل تشغيل', 'المشاريع والسجل والمكتبة'],
    cta: 'حمّل واشحن',
    more: 'متوفر أيضاً',
    note: 'الدفع بالبطاقة عبر Stripe من داخل البرنامج.',
    customTitle: 'اختر أي مبلغ يبدأ من $5',
    customLabel: 'تحصل على',
    noHidden: 'بدون رسوم مخفية',
    trialTitle: 'كريدت مجاني للبداية',
    trialBody: 'تاخذ 20 كريدت حتى تجرب البرنامج، مرة وحدة لكل كمبيوتر وصالحة لمدة 7 أيام. تشتغل على كل محركات الصور وثلاث من محركات الفيديو.',
  },
};

/** Same rule as the app's business checkout: personal total × 230/215, from $20, 100 MB of cloud space for company projects per dollar. */
export function businessFor(usd: number) {
  return { total: Math.floor((creditsFor(usd).total * 230) / 215), storageGb: usd / 10 };
}

const bizCopy = {
  en: {
    tag: 'Business',
    title: 'For studios\nand offices.',
    body: 'One company wallet for the whole team. Buy credits once, then share them with the people who render.',
    features: [
      'A company wallet, topped up by card',
      'Invite your team by email',
      'Give each member a budget: a fixed amount, an equal split, a weighted share or a target balance. Unused credit goes back to the wallet.',
      'Company projects saved in the cloud for the whole team, with usage per member',
    ],
    from: 'From $20 · more credits per dollar',
    rows: 'Company top-up',
    storage: 'cloud space for company projects',
    note: 'Each top-up adds cloud space where your company projects are saved, so the team opens the same files, plus downloads up to twice that size. The space lasts 12 months, then you have 30 more days to download your files. Set it up from the Business page in the app.',
    cta: 'Download & set up',
  },
  ar: {
    tag: 'الأعمال',
    title: 'للمكاتب\nوالشركات.',
    body: 'محفظة وحدة للشركة لكل الفريق. تشتري الكريدت مرة وحدة، وتوزعه على اللي يشتغلون رندر.',
    features: [
      'محفظة للشركة، تنشحن بالبطاقة',
      'ادعُ فريقك بالإيميل',
      'حدد ميزانية لكل عضو: مبلغ ثابت، أو تقسيم بالتساوي، أو حصة حسب الوزن، أو رصيد مستهدف. الكريدت اللي ما ينصرف يرجع للمحفظة.',
      'مشاريع الشركة محفوظة بالسحابة لكل الفريق، مع استهلاك كل عضو',
    ],
    from: 'يبدأ من $20 · كريدت أكثر لكل دولار',
    rows: 'شحن الشركة',
    storage: 'مساحة سحابية لمشاريع الشركة',
    note: 'كل شحنة تضيف مساحة سحابية تنحفظ بيها مشاريع الشركة، حتى الفريق كله يفتح نفس الملفات، ويا تحميل لحد ضعف هالمساحة. المساحة تبقى 12 شهر، وبعدها عندك 30 يوم بعد حتى تنزّل ملفاتك. تفعّلها من صفحة Business داخل البرنامج.',
    cta: 'حمّل وفعّل',
  },
};

function BusinessPlan() {
  const c = useCopy(bizCopy);
  const isAr = c === bizCopy.ar;
  return (
    <Reveal className="mt-14">
      <div id="business" className="grid scroll-mt-20 gap-10 bg-[#0b0b0c] p-7 text-white md:grid-cols-2 md:gap-12 md:p-12">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{c.tag}</p>
          <h3 className="mt-3 whitespace-pre-line text-[36px] font-bold leading-[0.95] tracking-[-0.04em] md:text-[52px]">{c.title}</h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">{c.body}</p>
          <ul className="mt-8 space-y-4 text-[14.5px] leading-relaxed text-white/85">
            {c.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#e63030] text-white">
                  <Check size={11} strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-8 border-t border-white/10 pt-8 md:border-s md:border-t-0 md:ps-12 md:pt-0">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-white/45">{c.from}</p>
            <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {[20, 50, 100].map((usd) => {
                const b = businessFor(usd);
                return (
                  <div key={usd} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-[30px] font-bold leading-none tracking-[-0.04em]" dir="ltr">
                      ${usd}
                    </span>
                    <span className="text-end">
                      <span className="block text-[17px] font-bold">
                        <span dir="ltr">{b.total.toLocaleString()}</span> {isAr ? 'كريدت' : 'credits'}
                      </span>
                      <span className="block text-[13px] text-white/50">
                        <span dir="ltr">{b.storageGb} GB</span> {c.storage}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-white/50">{c.note}</p>
          </div>
          <a
            href={LINKS.download}
            className="roll-host nudge flex h-12 items-center justify-between bg-[#e63030] px-5 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors hover:bg-white hover:text-[#0b0b0c]"
          >
            <Roll>{c.cta}</Roll>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function CustomAmount() {
  const c = useCopy(copy);
  const [usd, setUsd] = useState(30);
  const q = creditsFor(usd);
  return (
    <div className="grid gap-10 bg-[#0b0b0c] p-7 text-white md:grid-cols-2 md:p-12">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#e63030]">{c.custom}</p>
        <h3 className="mt-3 text-[30px] font-bold tracking-[-0.03em] md:text-[40px]">{c.customTitle}</h3>
        <label className="mt-10 block">
          <span className="sr-only">USD</span>
          <input
            type="range"
            min={5}
            max={1000}
            step={5}
            value={usd}
            onChange={(e) => setUsd(Number(e.target.value))}
            className="w-full accent-[#e63030]"
            dir="ltr"
          />
        </label>
        <div className="mt-3 flex justify-between text-[11px] font-bold uppercase tracking-[0.06em] text-white/40" dir="ltr">
          <span>$5</span>
          <span>$1,000</span>
        </div>
      </div>
      <div className="flex flex-col justify-end border-t border-white/10 pt-8 md:border-s md:border-t-0 md:ps-12 md:pt-0">
        <p className="text-[72px] font-bold leading-none tracking-[-0.05em] md:text-[96px]" dir="ltr">
          ${usd.toLocaleString()}
        </p>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.06em] text-white/40">{c.customLabel}</p>
        <p className="mt-1 text-[28px] font-bold tracking-[-0.02em]">
          <span dir="ltr">{q.total.toLocaleString()}</span> {c.credits}
        </p>
        {q.bonus > 0 && <p className="mt-1 text-sm text-[#e63030]">{c.bonus(q.bonus)}</p>}
      </div>
    </div>
  );
}

export function Pricing() {
  const c = useCopy(copy);
  const isAr = c === copy.ar;
  const [tab, setTab] = useState<'packages' | 'custom'>('packages');

  return (
    <section id="pricing" className="relative bg-white py-24 md:py-32">
      <Guides />
      <div className="frame relative z-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Eyebrow en="Pricing" ar="الأسعار" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-black/60">{c.body}</p>
            <div className="mt-6 max-w-xs border-s-2 border-[#e63030] ps-4">
              <p className="text-[15px] font-bold tracking-[-0.01em]">
                <span className="text-[28px] leading-none tracking-[-0.03em] text-[#e63030]" dir="ltr">20</span> {c.trialTitle}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-black/55">{c.trialBody}</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 md:col-span-3 md:flex-row md:items-end md:ps-8">
            <SplitTitle text={c.title} className="text-[64px] font-bold leading-[0.9] tracking-[-0.06em] md:text-[120px]" />
            <div className="flex w-fit items-center gap-1 rounded-full bg-[#f3f3f2] p-1 text-[12px] font-bold uppercase tracking-[0.04em]">
              {(['packages', 'custom'] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`relative rounded-full px-5 py-2.5 transition-colors ${tab === k ? 'text-white' : 'text-black/60 hover:text-black'}`}
                >
                  {tab === k && (
                    <motion.span layoutId="price-tab" className="absolute inset-0 rounded-full bg-[#0b0b0c]" transition={{ duration: 0.45, ease: EASE }} />
                  )}
                  <span className="relative">{k === 'packages' ? c.packages : c.custom}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait" initial={false}>
            {tab === 'packages' ? (
              <motion.div
                key="packages"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="grid gap-px bg-black/[0.08] md:grid-cols-3">
                  {plans.map((p, i) => {
                    const q = creditsFor(p.usd);
                    return (
                      <Reveal key={p.usd} delay={i * 0.07} y={20} className="bg-white">
                        <article className={`flex h-full flex-col p-7 md:p-9 ${p.popular ? 'bg-[#f3f3f2]' : ''}`}>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-[0.06em]" dir="ltr">
                              {String(i + 1).padStart(3, '0')}. <span className="text-black/35">/ {isAr ? p.echoEn : p.echoAr}</span>
                            </span>
                            {p.popular && (
                              <span className="rounded-full bg-[#e63030] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.04em] text-white">
                                {c.popular}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-6 text-[30px] font-bold tracking-[-0.03em]">{isAr ? p.echoAr : p.echoEn}</h3>
                          <div className="mt-8 flex items-end gap-2">
                            <RollingNumber value={`$${p.usd}`} className="text-[64px] font-bold tracking-[-0.05em]" delay={i * 0.1} />
                            <span className="mb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-black/40">{c.oneTime}</span>
                          </div>
                          <p className="mt-3 text-[17px] font-bold">
                            <span dir="ltr">{q.total.toLocaleString()}</span> {c.credits}
                          </p>
                          <p className="text-sm text-[#e63030]">{c.bonus(q.bonus)}</p>

                          <p className="mt-8 border-t border-black/10 pt-6 text-[11px] font-bold uppercase tracking-[0.06em] text-black/40">
                            {c.included}
                          </p>
                          <ul className="mt-4 space-y-3 text-sm">
                            {c.features.map((f) => (
                              <li key={f} className="flex items-center gap-3">
                                <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#0b0b0c] text-white">
                                  <Check size={11} strokeWidth={3} />
                                </span>
                                {f}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={LINKS.download}
                            className={`roll-host nudge mt-10 flex h-12 items-center justify-between px-5 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors ${
                              p.popular ? 'bg-[#e63030] text-white hover:bg-[#0b0b0c]' : 'bg-[#0b0b0c] text-white hover:bg-[#e63030]'
                            }`}
                          >
                            <Roll>{c.cta}</Roll>
                            <ArrowRight size={16} />
                          </a>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
                <div className="mt-px flex flex-wrap items-center gap-x-10 gap-y-3 bg-[#f3f3f2] px-7 py-5 text-sm md:px-9">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-black/40">{c.more}</span>
                  {[20, 1000].map((usd) => (
                    <span key={usd} className="font-semibold" dir="ltr">
                      ${usd.toLocaleString()} → {creditsFor(usd).total.toLocaleString()} {isAr ? 'كريدت' : 'credits'}
                    </span>
                  ))}
                  <button onClick={() => setTab('custom')} className="roll-host min-h-[40px] font-semibold text-[#e63030]">
                    <Roll>{isAr ? 'أو أي مبلغ من $5' : 'or any amount from $5'}</Roll>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="custom"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <CustomAmount />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-6 flex flex-wrap justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.06em] text-black/45">
            <span>{c.note}</span>
            <span className="text-black">{c.noHidden}</span>
          </div>
          <BusinessPlan />
        </div>
      </div>
    </section>
  );
}
