import React from "react";

/* Natijalar uchun o‘zimiz chizgan vektor rasmlar (SVG) — istalgan o‘lchamda tiniq ko‘rinadi */

export const BadgeArt = () => (
  <svg viewBox="0 0 320 200" role="img" aria-label="B2">
    <defs>
      <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb35c" /><stop offset="1" stopColor="#f57c00" /></linearGradient>
    </defs>
    <rect x="56" y="22" width="208" height="156" rx="16" fill="#fff" />
    <rect x="56" y="22" width="208" height="30" rx="16" fill="#e9ecfb" />
    <rect x="76" y="34" width="70" height="8" rx="4" fill="#3b3f99" />
    <rect x="76" y="68" width="120" height="8" rx="4" fill="#d9ddf5" />
    <rect x="76" y="86" width="96" height="8" rx="4" fill="#e6e9fb" />
    <rect x="76" y="104" width="110" height="8" rx="4" fill="#e6e9fb" />
    <text x="76" y="150" fontSize="26" fontWeight="700" fill="#3b3f99">عربي</text>
    <path d="M214 160l-10 32 18-9 10 11 6-33z" fill="#d96a00" />
    <path d="M238 160l6 33 10-11 18 9-10-32z" fill="#f57c00" />
    <circle cx="232" cy="130" r="38" fill="url(#bg1)" />
    <circle cx="232" cy="130" r="31" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 5" />
    <text x="232" y="141" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff">B2</text>
  </svg>
);

export const CodeArt = () => (
  <svg viewBox="0 0 320 200" role="img" aria-label="Hour of Code">
    <rect x="40" y="26" width="240" height="150" rx="14" fill="#0e1240" stroke="#5a6be0" strokeWidth="2" />
    <rect x="40" y="26" width="240" height="26" rx="14" fill="#1b2063" />
    <circle cx="60" cy="39" r="5" fill="#ff6b6b" /><circle cx="78" cy="39" r="5" fill="#ffd166" /><circle cx="96" cy="39" r="5" fill="#4ade80" />
    <rect x="60" y="70" width="46" height="8" rx="4" fill="#f57c00" /><rect x="114" y="70" width="80" height="8" rx="4" fill="#8aa0ff" />
    <rect x="76" y="90" width="90" height="8" rx="4" fill="#4ade80" /><rect x="174" y="90" width="40" height="8" rx="4" fill="#c4b5fd" />
    <rect x="76" y="110" width="60" height="8" rx="4" fill="#8aa0ff" /><rect x="144" y="110" width="70" height="8" rx="4" fill="#f57c00" />
    <rect x="60" y="130" width="100" height="8" rx="4" fill="#c4b5fd" />
    <rect x="60" y="150" width="10" height="14" rx="2" fill="#fff" className="art-blink" />
    <g transform="translate(236 108)"><rect width="64" height="44" rx="12" fill="#f57c00" /><text x="32" y="30" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">&lt;/&gt;</text></g>
  </svg>
);

export const TimelineArt = ({ dev }) => {
  const pts = [[34, 156], [84, 132], [138, 104], [192, 80], [244, 58], [290, 36]];
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="6">
      <path d={`M${pts.map((p) => p.join(" ")).join(" L")}`} fill="none" stroke="#5a6be0" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 5 ? 20 : 14} fill={i === 5 ? "#f57c00" : "#fff"} />
          <text x={x} y={y + (i === 5 ? 8 : 5)} textAnchor="middle" fontSize={i === 5 ? 22 : 14} fontWeight="800" fill={i === 5 ? "#fff" : "#3b3f99"}>{i === 5 ? "★" : i + 1}</text>
        </g>
      ))}
      <text x="296" y="78" textAnchor="end" fontSize="15" fontWeight="700" fill="#ffd09a">{dev}</text>
    </svg>
  );
};

export const WallArt = () => (
  <svg viewBox="0 0 320 200" role="img" aria-label="Certificates">
    <rect x="30" y="158" width="260" height="10" rx="5" fill="#a86b3c" />
    <rect x="30" y="168" width="260" height="6" rx="3" fill="#7d4a24" />
    {[[48, 54, 64, 90], [128, 30, 74, 114], [218, 62, 56, 82]].map(([x, y, w, h], i) => (
      <g key={i}>
        <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="6" fill="#2d2f7a" stroke="#ffb35c" strokeWidth="2" />
        <rect x={x} y={y} width={w} height={h} rx="3" fill="#fff" />
        <rect x={x + 8} y={y + 10} width={w - 16} height="6" rx="3" fill="#d9ddf5" />
        <rect x={x + 8} y={y + 24} width={w - 28} height="5" rx="2.5" fill="#e6e9fb" />
        <circle cx={x + w / 2} cy={y + h - 24} r="11" fill="#f57c00" />
        <text x={x + w / 2} y={y + h - 19} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">★</text>
      </g>
    ))}
  </svg>
);

export const TrophyArt = () => (
  <svg viewBox="0 0 240 200" role="img" aria-label="Trophy">
    <defs>
      <linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd27a" /><stop offset="1" stopColor="#f57c00" /></linearGradient>
    </defs>
    <path d="M80 36h80v44c0 34-18 52-40 52s-40-18-40-52z" fill="url(#tg1)" />
    <path d="M80 50H58c0 26 10 38 26 42M160 50h22c0 26-10 38-26 42" fill="none" stroke="#ffb35c" strokeWidth="9" strokeLinecap="round" />
    <rect x="112" y="130" width="16" height="26" fill="#e0690a" />
    <rect x="84" y="156" width="72" height="16" rx="6" fill="#3b3f99" />
    <rect x="96" y="148" width="48" height="10" rx="4" fill="#5a6be0" />
    <text x="120" y="92" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff">★</text>
    <g fill="#ffd27a"><circle cx="36" cy="40" r="4" /><circle cx="206" cy="30" r="5" /><circle cx="214" cy="110" r="3.5" /><circle cx="26" cy="120" r="3" /></g>
  </svg>
);
