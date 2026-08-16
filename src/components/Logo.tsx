import Link from "next/link";

export default function Logo({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const textColor = variant === "light" ? "text-ink-900" : "text-white";
  return (
    <Link
      href="/"
      aria-label="Solvopus Technologies home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <defs>
            <linearGradient id="solvopus-logo-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0b7a91" />
            </linearGradient>
          </defs>
          {/* Abstract octopus/solve node mark */}
          <circle cx="20" cy="20" r="11" fill="none" stroke="url(#solvopus-logo-grad)" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="4.5" fill="url(#solvopus-logo-grad)" />
          {/* tentacle/flow arms */}
          <path d="M20 9c0-3-2-5-5-5" stroke="url(#solvopus-logo-grad)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M31 20c3 0 5-2 5-5" stroke="url(#solvopus-logo-grad)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M20 31c0 3 2 5 5 5" stroke="url(#solvopus-logo-grad)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M9 20c-3 0-5 2-5 5" stroke="url(#solvopus-logo-grad)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </span>
      <span className={`flex flex-col leading-none ${textColor}`}>
        <span className="text-[15px] font-semibold tracking-tight">Solvopus</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-brand-500">Technologies</span>
      </span>
    </Link>
  );
}
