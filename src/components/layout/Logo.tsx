/**
 * Brand mark for مشتل المونسية — a sprout of three leaves rising over
 * a soil arc, set in a rounded badge that grades from Tropical Teal to
 * Baltic Blue. Used in the header, footer, favicon and OG image.
 */
export function LogoMark({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      aria-label={title}
      className={className}
    >
      <defs>
        <linearGradient id="munsia-badge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38a3a5" />
          <stop offset="100%" stopColor="#163e58" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="19" fill="url(#munsia-badge)" />
      {/* Soil arc */}
      <path
        d="M19 47.5 C 24 45, 40 45, 45 47.5"
        fill="none"
        stroke="#80ed99"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Stem */}
      <path
        d="M32 46.5 C 30.5 40, 31.5 33, 32.2 20.5"
        fill="none"
        stroke="#f6fcf8"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Top leaf */}
      <path
        d="M32.2 20.5 C 33.6 15, 38.8 12.2, 44.4 13.2 C 43.9 19.6, 38.3 22.8, 32.2 20.5 Z"
        fill="#f6fcf8"
      />
      {/* Side leaves */}
      <path
        d="M31.5 33.2 C 25 32.2, 20.4 27.7, 19.9 21.2 C 26.5 22.2, 31 27.2, 31.5 33.2 Z"
        fill="#80ed99"
      />
      <path
        d="M32.9 33.2 C 39.4 32.2, 44 27.7, 44.5 21.2 C 37.9 22.2, 33.4 27.2, 32.9 33.2 Z"
        fill="#80ed99"
      />
    </svg>
  );
}

/**
 * Full lockup: mark + Arabic wordmark (and optional tagline).
 * `light` renders the wordmark for dark surfaces.
 */
export function Logo({
  name,
  tagline,
  light = false,
  compact = false,
  className = "",
}: {
  name: string;
  tagline?: string;
  light?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark
        className={
          compact ? "h-[2.375rem] w-[2.375rem]" : "h-11 w-11 flex-none"
        }
      />
      <span className="min-w-0 leading-tight">
        <b
          className={`block truncate font-display ${
            compact ? "text-[17px]" : "text-xl"
          } ${light ? "text-white" : "text-baltic"}`}
        >
          {name}
        </b>
        {tagline ? (
          <small
            className={`block text-xs ${
              light ? "text-on-dark" : "text-ink-soft"
            }`}
          >
            {tagline}
          </small>
        ) : null}
      </span>
    </span>
  );
}
