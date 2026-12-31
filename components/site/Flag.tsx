// Small flags for the language switcher, drawn inline so they look the same
// on every platform (flag emoji do not render on Windows).

const FLAGS: Record<string, React.ReactNode> = {
  en: (
    <>
      <rect width="21" height="15" fill="#fff" />
      {[0, 2, 4, 6].map((i) => (
        <rect key={i} y={(i * 15) / 7} width="21" height={15 / 7} fill="#b5654a" />
      ))}
      <rect width="9.500" height={(15 / 7) * 4} fill="#3d4f7c" />
    </>
  ),
  es: (
    <>
      <rect width="21" height="15" fill="#b5654a" />
      <rect y="3.750" width="21" height="7.500" fill="#f0c94a" />
    </>
  ),
  pt: (
    <>
      <rect width="21" height="15" fill="#4d8a57" />
      <path d="M10.500 2 19 7.500 10.500 13 2 7.500Z" fill="#f0c94a" />
      <circle cx="10.500" cy="7.500" r="3" fill="#3d4f7c" />
    </>
  ),
  fr: (
    <>
      <rect width="7" height="15" fill="#3d4f7c" />
      <rect x="7" width="7" height="15" fill="#fff" />
      <rect x="14" width="7" height="15" fill="#b5654a" />
    </>
  ),
  de: (
    <>
      <rect width="21" height="5" fill="#1b1712" />
      <rect y="5" width="21" height="5" fill="#b5654a" />
      <rect y="10" width="21" height="5" fill="#f0c94a" />
    </>
  ),
};

export function Flag({ locale, className = "" }: { locale: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 21 15"
      width="21"
      height="15"
      aria-hidden
      className={`shrink-0 overflow-hidden rounded-[3px] ring-1 ring-ink/15 ${className}`}
    >
      {FLAGS[locale] ?? <rect width="21" height="15" fill="#e3d9c8" />}
    </svg>
  );
}
