import { cn } from "../../lib/utils";

/** Army Fitness Club monogram: a tactical shield with a loaded barbell. Inline SVG, infinitely scalable. */
export function Logo({
  className,
  variant = "signal",
}: {
  className?: string;
  variant?: "signal" | "white" | "mono";
}) {
  const stroke =
    variant === "white" ? "#ffffff" : variant === "mono" ? "#A1A1AA" : "#00E676";
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn("h-9 w-9", className)}
      aria-hidden="true"
    >
      <path
        d="M24 3.5 6 10v11c0 11.2 7.6 20.4 18 23.5C34.4 41.4 42 32.2 42 21V10L24 3.5Z"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* barbell */}
      <rect x="14" y="22.5" width="20" height="2.6" rx="1.3" fill={stroke} />
      <rect x="11.5" y="19.5" width="3" height="8.6" rx="1.2" fill={stroke} />
      <rect x="33.5" y="19.5" width="3" height="8.6" rx="1.2" fill={stroke} />
      <rect x="9.4" y="21" width="2.1" height="5.6" rx="1" fill={stroke} />
      <rect x="36.5" y="21" width="2.1" height="5.6" rx="1" fill={stroke} />
      {/* chevron rank */}
      <path
        d="M19 14.5 24 18l5-3.5"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display font-extrabold tracking-tight", className)}>
      ARMY<span className="text-signal">FIT</span>
    </span>
  );
}
