import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  /** Main action on light backgrounds. */
  timber: "bg-timber-600 text-white hover:bg-timber-700",
  /** Main action on dark backgrounds and photographs. */
  timberLight: "bg-timber-400 text-ink hover:bg-timber-300",
  outlineLight:
    "border border-paper/50 text-paper hover:border-paper hover:bg-paper/10",
  outlineDark: "border border-ink/35 text-ink hover:border-ink hover:bg-ink/5",
};

export type ButtonVariant = keyof typeof variants;

export function buttonClasses(variant: ButtonVariant, className = "") {
  return `inline-flex min-h-13 items-center justify-center gap-2.5 px-7 py-3 text-center font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;
}

export function ButtonLink({
  variant,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant: ButtonVariant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
