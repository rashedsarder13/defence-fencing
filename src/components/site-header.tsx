"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/button-link";
import { Logo } from "@/components/logo";
import { business, navigation } from "@/content/business";

/** `overlay` lets the header sit clear on top of the hero photograph. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const solid = scrolled || !overlay;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // The menu only exists on small screens, so close it if the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && menuRef.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-300 ${
        solid
          ? "bg-paper text-ink shadow-[0_1px_0_rgb(25_27_22/0.14)]"
          : "text-paper"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6 lg:h-20">
        <Link href="/#home">
          <Logo markClassName={solid ? "text-timber-600" : "text-timber-400"} />
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative py-2 font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-timber-400 after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 lg:gap-5">
          <a
            href={business.phone.href}
            className="hidden min-h-11 items-center gap-2 font-semibold whitespace-nowrap tabular-nums hover:underline hover:underline-offset-4 xl:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {business.phone.display}
          </a>
          <a
            href={business.phone.href}
            aria-label={`Call ${business.shortName} on ${business.phone.display}`}
            className="grid size-12 place-items-center xl:hidden"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          {/* Phones get the quote button in the bar at the foot of the screen. */}
          <div className="hidden sm:block">
            <ButtonLink
              href="/#contact"
              variant={solid ? "timber" : "timberLight"}
              className="min-h-11! px-5! py-2!"
            >
              Get a Free Quote
            </ButtonLink>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
            className="-mr-3 grid size-12 place-items-center lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-olive-900 text-paper transition-[opacity,translate] duration-300 ease-settle backdrop:bg-transparent starting:open:translate-x-8 starting:open:opacity-0"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-18 items-center justify-between">
            <Logo markClassName="text-timber-400" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="-mr-3 grid size-12 place-items-center"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul>
              {navigation.map((item) => (
                <li key={item.href} className="border-b border-paper/15">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="display block py-4 text-3xl"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3">
            <ButtonLink href="/#contact" variant="timberLight" onClick={closeMenu}>
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href={business.phone.href} variant="outlineLight">
              <Phone className="size-4" aria-hidden="true" />
              Call {business.phone.display}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
