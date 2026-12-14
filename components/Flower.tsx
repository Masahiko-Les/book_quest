import { FCOL, hash } from "@/lib/hash";
import type { Quest } from "@/lib/types";

// プロトタイプの flower() と同じ計算で花を描く
export default function Flower({ q, fresh }: { q: Quest; fresh: boolean }) {
  const c = FCOL[hash(q.id) % FCOL.length];
  const n = 5 + (hash(q.title) % 4);
  const r = 16;
  const petals = Array.from({ length: n }, (_, k) => {
    const a = (k * 2 * Math.PI) / n;
    const x = (60 + Math.cos(a) * r).toFixed(1);
    const y = (50 + Math.sin(a) * r).toFixed(1);
    return <ellipse key={k} cx={x} cy={y} rx="13" ry="9" transform={`rotate(${((a * 180) / Math.PI).toFixed(0)} ${x} ${y})`} fill={c} stroke="rgba(0,0,0,.12)" />;
  });
  return (
    <svg viewBox="0 0 120 150" aria-hidden="true" className="mx-auto block h-auto w-full max-w-[120px]">
      <g className={fresh ? "origin-[50%_100%] animate-grow [transform-box:view-box]" : undefined}>
        <path d="M60 62 V146" stroke="#3f7d4e" strokeWidth="5" />
        <path d="M60 110 Q40 96 30 104 Q44 118 60 114" fill="#5a9a63" />
        <path d="M60 124 Q82 110 92 118 Q78 132 60 128" fill="#5a9a63" />
        {petals}
        <circle cx="60" cy="50" r="10" fill="#7a1f3d" />
      </g>
    </svg>
  );
}
