import { cn } from "cn";

type Wash = {
  color: string;
  opacity: number;
  seed: number;
  blobs: readonly { cx: number; cy: number; rx: number; ry: number }[];
};

/* Layered like the watercolour behind the centre's logo: a pale halo, a royal pool, a sky splash. */
const washes: readonly Wash[] = [
  {
    color: "#cfe0f3",
    opacity: 0.95,
    seed: 4,
    blobs: [{ cx: 300, cy: 300, rx: 290, ry: 265 }],
  },
  {
    color: "#3a5fa3",
    opacity: 0.85,
    seed: 11,
    blobs: [
      { cx: 175, cy: 395, rx: 165, ry: 150 },
      { cx: 440, cy: 345, rx: 125, ry: 120 },
    ],
  },
  {
    color: "#4a9acb",
    opacity: 0.8,
    seed: 23,
    blobs: [
      { cx: 445, cy: 165, rx: 140, ry: 110 },
      { cx: 135, cy: 205, rx: 95, ry: 82 },
    ],
  },
];

const splatter = [
  [62, 112, 9], [96, 74, 5], [540, 92, 7], [572, 132, 4], [520, 548, 10],
  [560, 506, 5], [34, 488, 7], [76, 540, 4], [470, 40, 5], [168, 584, 6],
  [590, 330, 6], [14, 290, 5], [300, 18, 4],
] as const;

function WarpFilter({ id, seed, scale }: { id: string; seed: number; scale: number }) {
  return (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="4" seed={seed} />
      <feDisplacementMap in="SourceGraphic" scale={scale} xChannelSelector="R" yChannelSelector="G" />
      <feGaussianBlur stdDeviation="2" />
    </filter>
  );
}

export function Watercolor({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none relative", className)}>
      {washes.map((wash, index) => (
        <svg
          key={wash.seed}
          viewBox="0 0 600 600"
          className="animate-bloom absolute inset-0 size-full overflow-visible"
          style={{ animationDelay: `${index * 140}ms` }}
        >
          <WarpFilter id={`wash-${wash.seed}`} seed={wash.seed} scale={100} />
          <g filter={`url(#wash-${wash.seed})`} fill={wash.color} opacity={wash.opacity}>
            {wash.blobs.map((blob) => (
              <ellipse key={`${blob.cx}-${blob.cy}`} {...blob} />
            ))}
          </g>
        </svg>
      ))}
      <svg
        viewBox="0 0 600 600"
        className="animate-bloom absolute inset-0 size-full overflow-visible"
        style={{ animationDelay: "420ms" }}
      >
        <WarpFilter id="wash-splatter" seed={7} scale={14} />
        <g filter="url(#wash-splatter)" opacity={0.7}>
          {splatter.map(([cx, cy, r], index) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={index % 2 ? "#4a9acb" : "#3a5fa3"} />
          ))}
        </g>
      </svg>
    </div>
  );
}
