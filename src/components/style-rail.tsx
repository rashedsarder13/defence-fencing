"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

/** A sideways-scrolling run of panels. Works by touch, trackpad, keys or buttons. */
export function StyleRail({ children }: { children: ReactNode }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () =>
      setEnds({
        start: rail.scrollLeft <= 4,
        end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4,
      });
    update();
    rail.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    return () => {
      rail.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const rail = railRef.current;
    const panel = rail?.firstElementChild;
    if (!rail || !panel) return;
    rail.scrollBy({
      left: direction * panel.getBoundingClientRect().width,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const button =
    "grid size-13 place-items-center border border-paper/40 transition-colors hover:bg-paper/10 aria-disabled:cursor-default aria-disabled:border-paper/15 aria-disabled:text-paper/35 aria-disabled:hover:bg-transparent";

  return (
    <>
      <ul
        ref={railRef}
        tabIndex={0}
        aria-label="Fencing styles"
        className="rail flex snap-x snap-proximity overflow-x-auto focus-visible:-outline-offset-3"
      >
        {children}
      </ul>
      <div className="shell mt-8 flex gap-3">
        <button
          type="button"
          aria-label="Show earlier styles"
          aria-disabled={ends.start}
          onClick={() => move(-1)}
          className={button}
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Show more styles"
          aria-disabled={ends.end}
          onClick={() => move(1)}
          className={button}
        >
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
