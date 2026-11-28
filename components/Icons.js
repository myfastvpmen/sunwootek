const common = {
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
  'aria-hidden': true,
};

const ICONS = {
  engine: (
    <>
      <circle cx="31" cy="31" r="23" />
      <circle cx="31" cy="31" r="18" />
      <circle cx="31" cy="31" r="4" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M31 25q-6-5-3-12" transform={`rotate(${i * 30} 31 31)`} />
      ))}
    </>
  ),
  plane: (
    <path d="m7 36 14-6 8-20 5-2 1 19 16-5q5-1 6 2t-4 5l-17 6-9 17-4 1 3-16-12 3-5 7-3 1 1-10-4-5z" />
  ),
  gear: (
    <>
      <ellipse cx="24" cy="41" rx="9" ry="13" />
      <ellipse cx="24" cy="41" rx="4" ry="7" />
      <path d="M25 28 29 7h10l-5 24m-3-15h16m-14 4 13 15m-18 5h7" />
      <ellipse cx="41" cy="40" rx="8" ry="12" />
    </>
  ),
  wrench: (
    <>
      <path d="m11 48 23-23a14 14 0 0 1 17-18l-9 10 4 6 11-7a14 14 0 0 1-18 17L17 54a5 5 0 0 1-6-6z" />
      <circle cx="16" cy="49" r="1.8" />
    </>
  ),
};

export function Icon({ name }) {
  return <svg {...common}>{ICONS[name]}</svg>;
}

export function BrandMark() {
  return (
    <svg viewBox="0 0 52 36" aria-hidden="true">
      <path fill="#ff682e" d="M0 27 30 4h14L14 27z" />
      <path fill="currentColor" d="m15 33 27-21h10L25 33z" />
    </svg>
  );
}
