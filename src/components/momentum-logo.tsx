import Link from "next/link";

export function MomentumLogo({
  href = "/",
  size = "default",
}: {
  href?: string;
  size?: "default" | "sm";
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground transition-opacity hover:opacity-85"
    >
      <span
        className={`flex items-center justify-center rounded-lg bg-accent text-accent-foreground shadow-xs ${
          size === "sm" ? "h-7 w-7" : "h-8 w-8"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"}
          aria-hidden="true"
        >
          <path
            d="M4 17L9.5 11.5L13.5 15.5L20 7"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7H20V12"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={size === "sm" ? "text-base" : "text-[17px]"}>Momentum</span>
    </Link>
  );
}
