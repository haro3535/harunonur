/** The "h." mark used for the site icon. */
export function Mark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden>
      <rect width="512" height="512" rx="116" className="fill-fg" />
      <path
        d="M146 120V392M146 286C146 232 182 204 226 204C270 204 304 232 304 286V392"
        fill="none"
        strokeWidth="58"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-bg"
      />
      <circle cx="374" cy="392" r="31" className="fill-accent" />
    </svg>
  );
}
