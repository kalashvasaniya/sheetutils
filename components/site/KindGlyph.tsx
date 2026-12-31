import type { Kind, Tone } from "@/lib/tools";

const S = {
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const sheet = (
  x: number,
  y: number,
  w: number,
  h: number,
  rows: number,
  key?: string | number,
) => (
  <g key={key}>
    <rect x={x} y={y} width={w} height={h} rx="5" fill="#fffdf8" {...S} />
    {Array.from({ length: rows }, (_, i) => (
      <path
        key={i}
        d={`M${x + 6} ${y + 9 + i * 8}h${w - 12}`}
        fill="none"
        {...S}
        opacity={i === 0 ? 0.9 : 0.3}
      />
    ))}
  </g>
);

const arrow = (x: number, y: number) => (
  <path d={`M${x} ${y}h14m-5-5 5 5-5 5`} fill="none" {...S} strokeWidth="1.8" />
);

/** Small pictogram for each kind of tool. */
export function KindGlyph({
  kind,
  className,
}: {
  kind: Kind;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 64" className={className} aria-hidden>
      {kind === "merge" && (
        <>
          {sheet(4, 4, 34, 26, 2)}
          {sheet(4, 34, 34, 26, 2)}
          {arrow(46, 32)}
          {sheet(70, 8, 46, 48, 5)}
        </>
      )}
      {kind === "split" && (
        <>
          {sheet(4, 8, 46, 48, 5)}
          {arrow(58, 32)}
          {[2, 23, 44].map((y) => sheet(82, y, 34, 18, 1, y))}
        </>
      )}
      {kind === "join" && (
        <>
          {sheet(6, 8, 44, 48, 5)}
          {sheet(70, 8, 44, 48, 5)}
          <rect
            x="10"
            y="29"
            width="36"
            height="10"
            rx="3"
            fill="#6e7447"
            opacity=".3"
          />
          <rect
            x="74"
            y="29"
            width="36"
            height="10"
            rx="3"
            fill="#6e7447"
            opacity=".3"
          />
          <path
            d="M50 34h20"
            fill="none"
            {...S}
            strokeWidth="1.8"
            strokeDasharray="3 4"
          />
        </>
      )}
      {kind === "dedupe" && (
        <>
          {sheet(28, 4, 64, 56, 6)}
          <rect
            x="33"
            y="24"
            width="54"
            height="10"
            rx="3"
            fill="#b5654a"
            opacity=".3"
          />
          <path
            d="M36 29h48"
            fill="none"
            stroke="#b5654a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === "clean" && (
        <>
          {sheet(20, 6, 56, 52, 5)}
          <path
            d="M92 8c1.5 8 4 10.500 12 12-8 1.500-10.500 4-12 12-1.500-8-4-10.500-12-12 8-1.500 10.500-4 12-12zM100 40c.8 4 2 5.200 6 6-4 .8-5.200 2-6 6-.8-4-2-5.200-6-6 4-.8 5.200-2 6-6z"
            fill="#fffdf8"
            {...S}
          />
        </>
      )}
      {kind === "replace" && (
        <>
          {sheet(4, 8, 44, 48, 5)}
          <rect
            x="8"
            y="29"
            width="22"
            height="10"
            rx="3"
            fill="#b5654a"
            opacity=".35"
          />
          {arrow(54, 32)}
          {sheet(72, 8, 44, 48, 5)}
          <rect
            x="76"
            y="29"
            width="22"
            height="10"
            rx="3"
            fill="#6e7447"
            opacity=".4"
          />
        </>
      )}
      {kind === "filter" && (
        <>
          {sheet(4, 6, 46, 52, 5)}
          <path
            d="M62 12h46L90 33v17l-10 6V33z"
            fill="#fffdf8"
            {...S}
            strokeWidth="1.7"
          />
        </>
      )}
      {kind === "sort" && (
        <>
          <rect
            x="18"
            y="6"
            width="84"
            height="52"
            rx="5"
            fill="#fffdf8"
            {...S}
          />
          {[14, 26, 38, 50].map((y, i) => (
            <path
              key={y}
              d={`M28 ${y}h${14 + i * 12}`}
              fill="none"
              {...S}
              strokeWidth="3.5"
              opacity={0.3 + i * 0.2}
            />
          ))}
          <path
            d="M90 14v36m-6-7 6 7 6-7"
            fill="none"
            {...S}
            strokeWidth="1.8"
          />
        </>
      )}
      {kind === "columns" && (
        <>
          <rect
            x="18"
            y="6"
            width="84"
            height="52"
            rx="5"
            fill="#fffdf8"
            {...S}
          />
          <path d="M46 6v52M74 6v52" fill="none" {...S} opacity=".5" />
          <rect
            x="47"
            y="7"
            width="26"
            height="50"
            fill="#b5654a"
            opacity=".22"
          />
          <path
            d="m54 26 12 12m0-12-12 12"
            fill="none"
            stroke="#b5654a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === "transpose" && (
        <>
          {sheet(4, 20, 50, 24, 2)}
          <path
            d="M60 22c8-10 18-10 24 0m-7-1 7 1 1-7"
            fill="none"
            {...S}
            strokeWidth="1.8"
          />
          <rect
            x="88"
            y="6"
            width="26"
            height="52"
            rx="5"
            fill="#fffdf8"
            {...S}
          />
          <path d="M97 12v40M105 12v40" fill="none" {...S} opacity=".35" />
        </>
      )}
      {kind === "sample" && (
        <>
          {sheet(28, 4, 64, 56, 6)}
          {[21, 37, 45].map((y) => (
            <rect
              key={y}
              x="33"
              y={y - 4}
              width="54"
              height="8"
              rx="3"
              fill="#6e7447"
              opacity=".32"
            />
          ))}
        </>
      )}
      {kind === "convert" && (
        <>
          {sheet(4, 8, 44, 48, 5)}
          {arrow(54, 32)}
          <rect
            x="76"
            y="8"
            width="40"
            height="48"
            rx="5"
            fill="#fffdf8"
            {...S}
          />
          <path
            d="M92 20c-4 0-4 3-4 6s0 6-3 6c3 0 3 3 3 6s0 6 4 6m8-24c4 0 4 3 4 6s0 6 3 6c-3 0-3 3-3 6s0 6-4 6"
            fill="none"
            {...S}
            strokeWidth="1.600"
          />
        </>
      )}
      {kind === "compare" && (
        <>
          {sheet(6, 8, 46, 48, 5)}
          {sheet(68, 8, 46, 48, 5)}
          <rect
            x="72"
            y="28"
            width="38"
            height="10"
            rx="3"
            fill="#6e7447"
            opacity=".35"
          />
          <path
            d="M56 26v12m4-12v12"
            fill="none"
            {...S}
            strokeWidth="1.8"
            opacity=".5"
          />
        </>
      )}
      {kind === "view" && (
        <>
          {sheet(20, 2, 60, 60, 7)}
          <circle
            cx="84"
            cy="38"
            r="13"
            fill="#fffdf8"
            {...S}
            strokeWidth="1.8"
          />
          <path d="m93 48 10 10" fill="none" {...S} strokeWidth="2.4" />
        </>
      )}
      {kind === "count" && (
        <>
          {sheet(14, 4, 60, 56, 6)}
          <circle
            cx="88"
            cy="38"
            r="17"
            fill="#fffdf8"
            {...S}
            strokeWidth="1.8"
          />
          <path
            d="M83 30l-2 16m10-16-2 16m-10-11h14m-15 6h14"
            fill="none"
            {...S}
            strokeWidth="1.800"
          />
        </>
      )}
    </svg>
  );
}

export const TONE: Record<Tone, string> = {
  butter: "bg-butter",
  clay: "bg-clay/80",
  sage: "bg-sage",
  mist: "bg-mist",
  sand: "bg-[#eadfcb]",
  olive: "bg-[#cfd3ae]",
};
