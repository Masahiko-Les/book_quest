// プロトタイプの SVG をそのまま移したもの
export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 520 360" role="img" aria-label="丘の上の集会所と、紙が貼られた掲示板、積まれた本と花" className="block h-auto w-full">
      <circle cx="430" cy="70" r="38" fill="#f2b81f" />
      <path d="M0 270 Q130 200 260 250 T520 230 V360 H0Z" fill="#5c1730" />
      <path d="M0 310 Q160 260 300 300 T520 290 V360 H0Z" fill="#4a1226" />
      <rect x="150" y="120" width="230" height="150" rx="8" fill="#a8683a" />
      <rect x="162" y="132" width="206" height="126" rx="4" fill="#d9a46a" />
      <rect x="140" y="110" width="250" height="16" rx="4" fill="#7c4a26" />
      <rect x="170" y="270" width="14" height="60" fill="#7c4a26" />
      <rect x="346" y="270" width="14" height="60" fill="#7c4a26" />
      <g fill="#fdf1d8">
        <rect x="176" y="144" width="56" height="48" rx="3" transform="rotate(-4 204 168)" />
        <rect x="242" y="140" width="60" height="54" rx="3" />
        <rect x="310" y="146" width="48" height="44" rx="3" transform="rotate(5 334 168)" />
        <rect x="190" y="202" width="64" height="46" rx="3" transform="rotate(3 222 225)" />
        <rect x="268" y="204" width="54" height="44" rx="3" transform="rotate(-3 295 226)" />
      </g>
      <g fill="#7a1f3d">
        <circle cx="204" cy="146" r="4" />
        <circle cx="272" cy="142" r="4" />
        <circle cx="334" cy="148" r="4" />
        <circle cx="222" cy="204" r="4" />
        <circle cx="295" cy="206" r="4" />
      </g>
      <g stroke="#c4a07a" strokeWidth="3" strokeLinecap="round">
        <path d="M184 160h36M184 170h30M184 180h34" />
        <path d="M250 158h44M250 168h38M250 178h42" />
        <path d="M318 162h32M318 172h28" />
        <path d="M200 218h44M200 228h36" />
        <path d="M276 220h38M276 230h30" />
      </g>
      <g>
        <rect x="40" y="286" width="86" height="16" rx="2" fill="#f2b81f" />
        <rect x="48" y="270" width="74" height="16" rx="2" fill="#3f7d4e" />
        <rect x="36" y="254" width="80" height="16" rx="2" fill="#fdf1d8" />
        <rect x="52" y="238" width="62" height="16" rx="2" fill="#d9a46a" />
      </g>
      <g>
        <path d="M440 330v-46" stroke="#6db37e" strokeWidth="4" />
        <g fill="#f2b81f">
          <circle cx="440" cy="272" r="10" />
          <circle cx="452" cy="282" r="10" />
          <circle cx="428" cy="282" r="10" />
          <circle cx="446" cy="294" r="10" />
          <circle cx="434" cy="294" r="10" />
        </g>
        <circle cx="440" cy="285" r="7" fill="#7a1f3d" />
        <path d="M480 336v-34" stroke="#6db37e" strokeWidth="4" />
        <g fill="#fdf1d8">
          <circle cx="480" cy="294" r="8" />
          <circle cx="490" cy="302" r="8" />
          <circle cx="470" cy="302" r="8" />
          <circle cx="485" cy="311" r="8" />
          <circle cx="475" cy="311" r="8" />
        </g>
        <circle cx="480" cy="303" r="5" fill="#f2b81f" />
      </g>
    </svg>
  );
}
