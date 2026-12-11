import { business } from "@/content/business";

/** Five fence boards cut to the outline of a shield. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 46 48"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 6 4 2 8 6V31.5L0 24Z" />
      <path d="M9.5 6 13.5 2 17.5 6V40.5L9.5 33Z" />
      <path d="M19 6 23 2 27 6V42L23 46 19 42Z" />
      <path d="M28.5 6 32.5 2 36.5 6V33L28.5 40.5Z" />
      <path d="M38 6 42 2 46 6V24L38 31.5Z" />
    </svg>
  );
}

export function Logo({ markClassName = "" }: { markClassName?: string }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={`h-9 w-auto shrink-0 ${markClassName}`} />
      <span aria-hidden="true" className="leading-none">
        <span className="block text-[1.3rem] font-extrabold tracking-[-0.03em] [font-stretch:115%]">
          Defence
        </span>
        <span className="mt-1 block text-[0.83rem] font-semibold [font-stretch:112%]">
          Fencing LTD
        </span>
      </span>
      <span className="sr-only">{business.name}</span>
    </span>
  );
}
