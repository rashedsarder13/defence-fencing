"use client";

import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { buttonClasses } from "@/components/button-link";
import { EnquireLink } from "@/components/enquire-link";
import { business } from "@/content/business";
import { projects } from "@/content/projects";

/** Tile shapes, in project order. The pattern repeats for longer lists. */
const tiles = [
  "lg:col-span-7 lg:h-[36rem]",
  "lg:col-span-5 lg:h-[36rem]",
  "lg:col-span-6 lg:h-[27rem]",
  "lg:col-span-6 lg:h-[27rem]",
  "lg:col-span-5 lg:h-[24rem]",
  "lg:col-span-7 lg:h-[24rem]",
];

export function Gallery() {
  const [openIndex, setOpenIndex] = useState(0);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const current = projects[openIndex];

  if (!current) return null;

  const open = (index: number) => {
    setOpenIndex(index);
    lightboxRef.current?.showModal();
  };
  const close = () => lightboxRef.current?.close();
  const step = (by: number) =>
    setOpenIndex((index) => (index + by + projects.length) % projects.length);

  return (
    <>
      <ul className="mt-12 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-12 lg:gap-4">
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={`${project.stage ? "h-64 sm:h-80" : "col-span-2 h-80 sm:h-96"} ${tiles[index % tiles.length]} ${
              // The halves of a before-and-after pair sit edge to edge.
              project.stage === "Before" ? "-mr-3 lg:-mr-4" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => open(index)}
              className="group relative block h-full w-full overflow-hidden bg-olive-800 text-left text-paper focus-visible:z-10 focus-visible:outline-timber-600"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1440px) 760px, (min-width: 1024px) 56vw, 92vw"
                style={{ objectPosition: project.focus }}
                className="object-cover transition-transform duration-[1100ms] ease-settle group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(23_28_19/0.88)_0%,rgb(23_28_19/0.45)_26%,rgb(23_28_19/0)_50%)]"
              />
              {project.stage && (
                <span
                  className={`absolute top-0 px-4 py-2 font-semibold ${
                    project.stage === "Before"
                      ? "right-0 bg-olive-950"
                      : "left-0 bg-timber-600"
                  }`}
                >
                  {project.stage}
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                <span>
                  {project.illustrative && (
                    <span className="mb-1 block text-sm text-paper/90">
                      Illustrative
                    </span>
                  )}
                  <span className="heading-md block">{project.title}</span>
                </span>
                <Expand
                  className="mb-1 size-5 shrink-0 max-sm:hidden"
                  aria-hidden="true"
                />
              </span>
              <span className="sr-only">View larger image</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={lightboxRef}
        aria-label="Image viewer"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-olive-950 text-paper transition-opacity duration-300 starting:open:opacity-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-3 lg:px-8">
            <p aria-live="polite" className="text-olive-200 tabular-nums">
              {openIndex + 1} of {projects.length}
              <span className="sr-only">: {current.title}</span>
            </p>
            <button
              type="button"
              aria-label="Close image viewer"
              onClick={close}
              className="-mr-3 grid size-12 place-items-center"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 grow">
            <Image
              key={current.id}
              src={current.image}
              alt={current.alt}
              fill
              sizes="100vw"
              loading="eager"
              placeholder="blur"
              style={{ objectFit: "contain" }}
            />
          </div>

          <div className="shell flex flex-col gap-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:py-7">
            <div>
              <p className="heading-md">
                {current.stage && `${current.stage}: `}
                {current.title}
              </p>
              <p className="mt-1.5 max-w-[60ch] leading-relaxed text-olive-200">
                {current.description}
                {current.illustrative &&
                  ` Illustrative photo, not a completed ${business.shortName} project.`}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => step(-1)}
                className="grid size-13 shrink-0 place-items-center border border-paper/40 transition-colors hover:bg-paper/10"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => step(1)}
                className="grid size-13 shrink-0 place-items-center border border-paper/40 transition-colors hover:bg-paper/10"
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
              <EnquireLink
                onNavigate={close}
                className={buttonClasses("timberLight", "grow")}
              >
                Get a quote
              </EnquireLink>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
