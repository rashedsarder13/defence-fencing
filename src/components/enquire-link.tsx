"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/** Tells the quote form which service to preselect. */
export const SELECT_SERVICE_EVENT = "enquiry:select-service";

/** A link to the quote form that also chooses a service in it. */
export function EnquireLink({
  serviceId,
  onNavigate,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  serviceId?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      {...props}
      href="/#contact"
      onClick={() => {
        onNavigate?.();
        if (serviceId) {
          window.dispatchEvent(
            new CustomEvent(SELECT_SERVICE_EVENT, { detail: serviceId }),
          );
        }
      }}
    />
  );
}
