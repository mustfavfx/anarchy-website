import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

/**
 * The app's builder canvas, drawn behind the hero: one source render branching
 * into mood nodes, joined by dashed red edges with port dots — the same visual
 * language as the node canvas inside Anarchy.
 */

type Node = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  src: string;
  en: string;
  ar: string;
  video?: boolean;
};

const W = 150;
const H = 100;

const nodes: Node[] = [
  { id: 's', x: 70, y: 210, w: 176, h: 116, src: '/renders/villa-original.webp', en: 'Source · 3ds Max', ar: 'الأصل · 3ds Max' },
  { id: 'a', x: 420, y: 118, w: W, h: H, src: '/renders/villa-fog.webp', en: 'Morning fog', ar: 'ضباب الصباح' },
  { id: 'b', x: 456, y: 300, w: W, h: H, src: '/renders/villa-night.webp', en: 'Night falls', ar: 'حين يحلّ الليل' },
  { id: 'c', x: 250, y: 520, w: W, h: H, src: '/renders/villa-sunset.webp', en: 'Golden hour', ar: 'ساعة الغروب' },
  { id: 'd', x: 820, y: 150, w: W, h: H, src: '/renders/villa-night-detail.webp', en: 'Upscale ×2', ar: 'تكبير ×2' },
  { id: 'e', x: 1190, y: 196, w: 176, h: 116, src: '/renders/villa-night-detail.webp', en: 'Clip · Veo 3.1', ar: 'مقطع · Veo 3.1', video: true },
];

const edges: [string, string][] = [
  ['s', 'a'],
  ['s', 'b'],
  ['s', 'c'],
  ['b', 'd'],
  ['d', 'e'],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function edgePath(from: Node, to: Node) {
  const x1 = from.x + from.w;
  const y1 = from.y + from.h / 2;
  const x2 = to.x;
  const y2 = to.y + to.h / 2;
  const dx = Math.max(60, (x2 - x1) * 0.5);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

const RED = '#e63030';

export function HeroGraph({ className = '' }: { readonly className?: string }) {
  const { lang } = useLanguage();
  return (
    <svg
      className={className}
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {nodes.map((n) => (
          <clipPath key={n.id} id={`hg-clip-${n.id}`}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={7} />
          </clipPath>
        ))}
        <radialGradient id="hg-glow" cx="0.3" cy="0.4" r="0.6">
          <stop offset="0" stopColor={RED} stopOpacity="0.22" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1440" height="800" fill="url(#hg-glow)" />

      {/* faint watermark, as on the app canvas */}
      <text
        x="1060"
        y="640"
        fontSize="120"
        fontWeight="800"
        letterSpacing="-6"
        fill="#ffffff"
        fillOpacity="0.035"
        fontFamily="DM Sans, sans-serif"
      >
        ANARCHY
      </text>

      {/* edges */}
      {edges.map(([f, t], i) => {
        const d = edgePath(byId[f], byId[t]);
        return (
          <g key={`${f}-${t}`}>
            <motion.path
              d={d}
              fill="none"
              stroke={RED}
              strokeOpacity={0.25}
              strokeWidth={1.6}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 1.2 + i * 0.18, ease: [0.65, 0, 0.35, 1] }}
            />
            <motion.path
              d={d}
              fill="none"
              stroke={RED}
              strokeWidth={1.6}
              strokeDasharray="5 6"
              className="hg-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.6, delay: 2.2 + i * 0.18 }}
            />
          </g>
        );
      })}

      {/* nodes */}
      {nodes.map((n, i) => (
        <motion.g
          key={n.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <g className="hg-float" style={{ animationDelay: `${i * -1.3}s` }}>
            <text
              x={n.x}
              y={n.y - 9}
              fontSize="11"
              fontWeight="600"
              fill="#ffffff"
              fillOpacity="0.5"
              fontFamily="DM Sans, IBM Plex Sans Arabic, sans-serif"
              direction={lang === 'ar' ? 'rtl' : 'ltr'}
              textAnchor={lang === 'ar' ? 'end' : 'start'}
              dx={lang === 'ar' ? n.w : 0}
            >
              {lang === 'ar' ? n.ar : n.en}
            </text>
            <rect x={n.x - 1} y={n.y - 1} width={n.w + 2} height={n.h + 2} rx={8} fill="#141414" stroke="#ffffff" strokeOpacity="0.12" />
            <image
              href={n.src}
              x={n.x}
              y={n.y}
              width={n.w}
              height={n.h}
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#hg-clip-${n.id})`}
              opacity={0.82}
            />
            {n.video && (
              <g>
                <circle cx={n.x + n.w / 2} cy={n.y + n.h / 2} r={15} fill="#000" fillOpacity="0.55" />
                <path
                  d={`M ${n.x + n.w / 2 - 4} ${n.y + n.h / 2 - 6} L ${n.x + n.w / 2 + 7} ${n.y + n.h / 2} L ${n.x + n.w / 2 - 4} ${n.y + n.h / 2 + 6} Z`}
                  fill="#fff"
                />
              </g>
            )}
            {/* ports */}
            <circle cx={n.x} cy={n.y + n.h / 2} r={4.2} fill={RED} stroke="#0b0b0c" strokeWidth={1.5} />
            <circle cx={n.x + n.w} cy={n.y + n.h / 2} r={4.2} fill={RED} stroke="#0b0b0c" strokeWidth={1.5} />
          </g>
        </motion.g>
      ))}
    </svg>
  );
}
