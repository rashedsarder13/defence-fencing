"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { business } from "@/content/business";

/**
 * Call and quote buttons fixed to the bottom of small screens. Steps aside
 * while the hero or contact section, which have their own buttons, is showing.
 */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showing = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) showing.add(entry.target);
          else showing.delete(entry.target);
        }
        setVisible(showing.size === 0);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    for (const id of ["home", "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-paper pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_0_rgb(25_27_22/0.18)] transition-transform duration-300 ease-settle md:hidden ${
        visible ? "" : "translate-y-[calc(100%+2px)]"
      }`}
    >
      <a
        href={business.phone.href}
        className="flex min-h-15 items-center justify-center gap-2 font-semibold"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call now
      </a>
      <a
        href="#contact"
        className="flex min-h-15 items-center justify-center bg-timber-600 font-semibold text-white"
      >
        Get a Free Quote
      </a>
    </div>
  );
}
