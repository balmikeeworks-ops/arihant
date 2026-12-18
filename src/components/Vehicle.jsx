// Side-view vehicle silhouettes (inline SVG, no image requests).
const BODIES = {
  sedan: 'M14 62h10c2-10 10-16 20-16s18 6 20 16h68c2-10 10-16 20-16s18 6 20 16h14V50l-22-6-26-20c-6-4-12-6-20-6H78c-10 0-18 4-26 10L36 40l-18 4c-3 1-4 3-4 6Z',
  muv: 'M12 62h12c2-10 10-16 20-16s18 6 20 16h68c2-10 10-16 20-16s18 6 20 16h16V44l-16-4-20-22c-4-4-10-6-16-6H62c-8 0-14 3-20 8L24 36l-8 4c-3 1-4 3-4 6Z',
  van: 'M8 62h16c2-10 10-16 20-16s18 6 20 16h72c2-10 10-16 20-16s18 6 20 16h16V22c0-6-4-10-10-10H40c-8 0-12 4-16 10L10 40c-1 2-2 4-2 6Z',
};
const WINDOWS = {
  sedan: 'M60 40l14-12c4-3 8-4 12-4h28c6 0 10 1 14 4l14 12Z',
  muv: 'M48 38l14-16c3-3 6-4 10-4h62c4 0 7 1 10 4l14 16Z',
  van: 'M32 38l8-14c2-4 5-6 9-6h18v20Zm40 0V18h30v20Zm36 0V18h30v20Zm36 0V18h28c3 0 4 2 4 4v16Z',
};

export default function Vehicle({ kind = 'sedan', className = '' }) {
  return (
    <svg viewBox="0 0 200 84" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="78" rx="86" ry="4" fill="#4a0f1c" opacity=".12" />
      <path d={BODIES[kind]} fill="currentColor" />
      <path d={WINDOWS[kind]} fill="#cfe0e6" />
      {[44, 152].map((x) => (
        <g key={x}>
          <circle cx={x} cy="64" r="13" fill="#4a0f1c" />
          <circle cx={x} cy="64" r="5" fill="#d6d8d1" />
        </g>
      ))}
    </svg>
  );
}
