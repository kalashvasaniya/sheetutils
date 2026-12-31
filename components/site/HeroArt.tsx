// The hero illustration: a hillside town built out of spreadsheet cells.
// Drawn in SVG so it is sharp at any size and adds no image request.

const CELL_W = 64;
const CELL_H = 40;
const HEIGHTS = [2, 3, 5, 4, 6, 8, 5, 7, 9, 6, 8, 10, 7, 5, 6, 4, 3, 2];
const FILLS = [
  "#f7eedd",
  "#f7eedd",
  "#f1e4cc",
  "#f7eedd",
  "#f5e0a8",
  "#f7eedd",
  "#e3e4d0",
  "#f1e4cc",
  "#f7eedd",
  "#e8a98c",
  "#f7eedd",
];
const ROOF = "#b5654a";

export function HeroArt() {
  const width = 1440;
  const height = 540;
  const left = (width - HEIGHTS.length * CELL_W) / 2;

  return (
    <div className="relative -mt-16 h-[340px] overflow-hidden sm:h-[440px] lg:h-[520px]">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Illustration of a hillside town built from spreadsheet cells"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7f97a6" />
            <stop offset=".55" stopColor="#b9c2bd" />
            <stop offset="1" stopColor="#ecdcc0" />
          </linearGradient>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fa6ae" />
            <stop offset="1" stopColor="#b7c3bf" />
          </linearGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <rect width={width} height={height} fill="url(#sky)" />
        <circle
          className="hero-sun"
          cx="1130"
          cy="150"
          r="46"
          fill="#f6e7c4"
          opacity=".85"
        />
        <g
          className="hero-clouds"
          fill="#fff"
          opacity=".55"
          filter="url(#blur)"
        >
          <ellipse cx="260" cy="150" rx="170" ry="34" />
          <ellipse cx="380" cy="118" rx="110" ry="30" />
          <ellipse cx="930" cy="96" rx="150" ry="28" />
          <ellipse cx="1290" cy="230" rx="130" ry="24" />
        </g>
        <path
          d="M0 330 L130 250 L250 300 L390 215 L520 290 L650 240 L800 300 L960 225 L1100 290 L1250 235 L1440 310 V540 H0Z"
          fill="#7b8f9b"
          opacity=".75"
        />
        <path
          d="M0 380 L160 320 L330 365 L520 310 L700 370 L900 320 L1090 372 L1270 325 L1440 368 V540 H0Z"
          fill="#66796f"
          opacity=".8"
        />
        <rect y="410" width={width} height="130" fill="url(#lake)" />
        <path
          d="M0 470 Q240 430 420 462 T860 452 T1440 468 V540 H0Z"
          fill="#7f8a5c"
        />

        {/* cypress trees */}
        {[70, 118, 1318, 1372, 1250].map((x, i) => (
          <path
            key={x}
            d={`M${x} 520 Q${x - 16} ${400 - i * 14} ${x} ${300 - i * 18} Q${x + 16} ${400 - i * 14} ${x} 520Z`}
            fill="#3f4a37"
          />
        ))}

        {/* the town */}
        {HEIGHTS.map((h, col) => {
          const x = left + col * CELL_W;
          return (
            <g
              key={col}
              className="hero-col"
              style={{ animationDelay: `${120 + Math.abs(col - 8.5) * 55}ms` }}
            >
              {Array.from({ length: h }, (_, row) => {
                const y = height - (row + 1) * CELL_H;
                const top = row === h - 1;
                const fill = top
                  ? ROOF
                  : FILLS[(col * 7 + row * 13) % FILLS.length];
                return (
                  <g key={row}>
                    <rect
                      x={x}
                      y={y}
                      width={CELL_W}
                      height={CELL_H}
                      fill={fill}
                      stroke="#cbb994"
                      strokeWidth="1"
                    />
                    {!top && (col + row) % 3 !== 0 && (
                      <rect
                        x={x + 10}
                        y={y + 17}
                        width={18 + ((col * 5 + row * 11) % 26)}
                        height="5"
                        rx="2.5"
                        fill="#1b1712"
                        opacity=".16"
                      />
                    )}
                    {top && (
                      <rect
                        x={x + 10}
                        y={y + 17}
                        width="30"
                        height="5"
                        rx="2.5"
                        fill="#fff"
                        opacity=".5"
                      />
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* foreground: one continuous rise of grass in front of the lowest cells */}
        <path
          d="M0 496 C180 470 330 474 470 500 C600 522 840 522 970 500 C1110 474 1260 470 1440 496 V540 H0Z"
          fill="#6f7a4c"
        />
        <path
          d="M0 512 C220 492 380 500 520 518 C640 532 800 532 920 518 C1060 500 1220 492 1440 512 V540 H0Z"
          fill="#636d43"
        />
      </svg>
      <div className="scallop absolute inset-x-0 bottom-0" />
    </div>
  );
}
