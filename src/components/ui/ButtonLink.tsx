import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "baltic" | "whatsapp" | "line" | "light-line" | "paper";
type Size = "md" | "sm" | "lg";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  prefetch?: boolean;
}

const variantClasses: Record<Variant, string> = {
  baltic: "bg-baltic text-white hover:bg-baltic-deep",
  whatsapp: "bg-whatsapp text-white hover:brightness-110",
  line: "border-[1.5px] border-baltic text-baltic hover:border-teal-deep hover:text-teal-deep",
  "light-line":
    "border-[1.5px] border-white/40 text-white hover:border-white hover:bg-white/10",
  paper: "bg-paper text-baltic hover:bg-white",
};

const sizeClasses: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-[1.375rem] text-base",
  lg: "min-h-[3.25rem] px-6 text-base",
};

/**
 * Pill-shaped action link used across the site.
 * Server component — no client JS involved.
 */
export function ButtonLink({
  href,
  children,
  variant = "baltic",
  size = "md",
  icon: Icon,
  external = false,
  className = "",
  ariaLabel,
  prefetch,
}: ButtonLinkProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2",
    "rounded-full font-semibold text-center",
    "transition-colors duration-200",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {Icon ? <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" /> : null}
      <span>{children}</span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      aria-label={ariaLabel}
      prefetch={prefetch}
    >
      {inner}
    </Link>
  );
}
