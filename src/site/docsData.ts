/**
 * Credit prices shown on the Docs page.
 *
 * Computed on 2026-11-30 by calling the app's own server pricing code
 * (Anarchy AI app: supabase/functions/_shared/modelPricing.ts, kieImageModels.ts,
 * kieVideoModels.ts, kieUpscalePricing.ts) with each engine's common settings,
 * for one image or one second of video. Engine names follow the app's engine
 * picker (src/features/builder/controlPanel/panelTypes.tsx → ENGINES).
 * Recompute when the app's pricing files change.
 */

export const PRICES_CHECKED = { en: 'Prices checked against the app on 30 November 2026', ar: 'الأسعار مطابقة للبرنامج بتاريخ 30 تشرين الثاني 2026' };

export type PriceRow = { engine: string; maker: string; options: [string, number][]; noteEn?: string; noteAr?: string };

export const imagePrices: PriceRow[] = [
  { engine: 'Nano Banana 2.1', maker: 'Google', options: [['1K', 0.7], ['2K', 1], ['4K', 2.2]] },
  { engine: 'Nano Banana 2', maker: 'Google', options: [['1K', 1.1], ['2K', 1.2], ['4K', 2.2]] },
  { engine: 'Nano Banana 2 Lite', maker: 'Google', options: [['1K', 0.7]] },
  { engine: 'Nano Banana Pro', maker: 'Google', options: [['1K–2K', 2.9], ['4K', 5.8]] },
  { engine: 'GPT Image 2', maker: 'OpenAI', options: [['Low', 0.3], ['Medium', 0.9], ['High', 2.5]] },
  { engine: 'GPT Image 2.5', maker: 'OpenAI', options: [['Low', 0.3], ['Medium', 0.9], ['High', 2.5], ['X-High', 4.8], ['Max', 9.6]] },
  {
    engine: 'GPT Image 2.6',
    maker: 'OpenAI',
    options: [['1K low', 1.16], ['1K medium', 2], ['1K high', 5], ['2K high', 17.6], ['4K high', 68], ['Economy 1K', 0.56]],
    noteEn: 'Billed by actual usage: these are the most a run can cost.',
    noteAr: 'يُحاسَب حسب الاستخدام الفعلي: هذه أعلى كلفة ممكنة.',
  },
  { engine: 'Seedream 5.5', maker: 'ByteDance', options: [['1K', 0.4], ['2K', 0.7], ['3K', 1.58]], noteEn: 'Each reference image adds 0.16.', noteAr: 'كل صورة مرجعية تضيف 0.16.' },
  { engine: 'Seedream 5 Pro', maker: 'ByteDance', options: [['Standard', 0.9], ['2K–4K', 1.8]] },
  { engine: 'Kling Image 4.0', maker: 'Kuaishou', options: [['2K', 1.26], ['4K', 1.89], ['8K', 3.15]] },
  { engine: 'Qwen Image 2.1', maker: 'Alibaba', options: [['1K', 0.45], ['2K', 0.89]] },
  { engine: 'FLUX 3 Image', maker: 'Black Forest Labs', options: [['1K', 0.5], ['2K', 1], ['4K', 5.9]] },
  { engine: 'FLUX Depth · FLUX Edges', maker: 'Black Forest Labs', options: [['Edit', 1]], noteEn: 'Keeps the geometry of a CAD export or clay render.', noteAr: 'يحافظ على هندسة ملف CAD أو رندر الكتلة.' },
  { engine: 'Krea 2 Large', maker: 'Krea', options: [['Image', 1.4]] },
  { engine: 'Pruna P-Image', maker: 'Pruna', options: [['Image', 0.1]] },
];

export const veoPrices: PriceRow[] = [
  { engine: 'Veo 3.1 Lite', maker: 'Google', options: [['720p', 3.34], ['1080p', 3.89]] },
  { engine: 'Veo 3.1 Fast', maker: 'Google', options: [['720p', 6.67], ['1080p', 7.23]] },
  { engine: 'Veo 3.1 Quality', maker: 'Google', options: [['720p', 27.78], ['1080p', 28.34]] },
];

export const videoPrices: PriceRow[] = [
  { engine: 'MAGI-2', maker: 'Sand AI', options: [['1080p + sound', 2.35]], noteEn: '4 to 30 seconds.', noteAr: 'من 4 إلى 30 ثانية.' },
  { engine: 'Kling 4.0', maker: 'Kuaishou', options: [['720p', 3.1], ['1080p', 4.5]] },
  { engine: 'Kling 4 Flash', maker: 'Kuaishou', options: [['Standard', 1.8]] },
  { engine: 'Kling 3 Omni', maker: 'Kuaishou', options: [['Standard', 3.3]] },
  { engine: 'Seedance 2.5', maker: 'ByteDance', options: [['480p', 2], ['720p', 4.5]] },
  { engine: 'Seedance 2.0', maker: 'ByteDance', options: [['480p', 1.6], ['720p', 3.5], ['1080p', 8.7]] },
  { engine: 'PixVerse v6', maker: 'PixVerse', options: [['720p', 1.8]] },
  { engine: 'Grok Imagine 1.5', maker: 'xAI', options: [['Standard', 1.6]] },
  { engine: 'MiniMax H3 Lite', maker: 'MiniMax', options: [['480p', 0.5], ['720p', 0.8]] },
  { engine: 'Pruna P-Video', maker: 'Pruna', options: [['720p', 0.4], ['1080p', 0.8]] },
];

export const upscalePrices: PriceRow[] = [
  { engine: 'Anarchy Upscale', maker: 'Anarchy', options: [['×2', 1.25], ['×4', 1.5], ['×8', 2.5]], noteEn: 'From a 1024 × 1024 image, up to 8K.', noteAr: 'من صورة 1024 × 1024، حتى 8K.' },
  { engine: 'Topaz Labs Upscale', maker: 'Topaz', options: [['×4', 1]], noteEn: 'From a 1 MP image.', noteAr: 'من صورة 1 ميغابكسل.' },
  { engine: 'Pruna AI Upscale', maker: 'Pruna', options: [['To 4 MP', 0.1], ['To 16 MP', 0.4]] },
  {
    engine: 'Clarity Upscaler',
    maker: 'Clarity',
    options: [['×2', 3], ['×4', 10]],
    noteEn: 'Reserved up front; you pay the actual GPU time and get the rest back.',
    noteAr: 'يُحجز مقدماً، وتدفع وقت المعالجة الفعلي ويرجع الباقي.',
  },
];

export const packages: [number, number][] = [
  [10, 105],
  [20, 215],
  [50, 550],
  [100, 1150],
  [1000, 12500],
];
