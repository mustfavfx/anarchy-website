import { useLanguage } from '../../contexts/LanguageContext';

const models = [
  { name: 'GPT Image 2.5', logo: '/engines/openai.png', invert: true },
  { name: 'Nano Banana 2', logo: '/engines/google.png', invert: false },
  { name: 'FLUX 3', logo: '/engines/bfl.png', invert: true },
  { name: 'Seedream 5 Pro', logo: '/engines/bytedance.png', invert: false },
  { name: 'Grok Imagine', logo: null, invert: false },
];

export function ModelStrip() {
  const { lang } = useLanguage();
  const label = lang === 'ar' ? 'أقوى نماذج الصور، في مكان واحد' : 'The leading image models, in one place';

  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-8 pt-24">
      <p className="text-center text-[11px] uppercase tracking-[0.22em] text-gray-500">{label}</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5" dir="ltr">
        {models.map((m) => (
          <li key={m.name} className="flex items-center gap-2.5 text-[15px] font-medium text-gray-300/80">
            {m.logo ? (
              <img
                src={m.logo}
                alt=""
                className={`h-6 w-6 object-contain opacity-80 ${m.invert ? 'invert' : ''}`}
              />
            ) : (
              <span className="grid h-6 w-6 place-items-center rounded-md border border-white/15 text-[11px] font-bold text-gray-300">
                X
              </span>
            )}
            {m.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
