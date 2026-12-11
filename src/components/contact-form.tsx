"use client";

import { Camera, ChevronDown, CircleCheck, Phone, X } from "lucide-react";
import {
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  type Ref,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";

import { submitEnquiry } from "@/app/actions";
import { buttonClasses } from "@/components/button-link";
import { SELECT_SERVICE_EVENT } from "@/components/enquire-link";
import { business } from "@/content/business";
import { enquiryOptions } from "@/content/services";
import {
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
  enquiryFields,
  initialEnquiryState,
  lengthLabel,
  lengthUnits,
  readEnquiry,
  serviceLabel,
  validateEnquiry,
} from "@/lib/enquiry";
import { shrinkPhoto } from "@/lib/shrink-photo";

type Photo =
  | { status: "preparing" }
  | { status: "ready"; file: File; name: string };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitEnquiry,
    initialEnquiryState,
  );
  // null = nothing checked in the browser yet, so show what the server said.
  const [clientErrors, setClientErrors] = useState<EnquiryErrors | null>(null);
  const errors = clientErrors ?? state.errors;
  const [photo, setPhoto] = useState<Photo | null>(null);
  const preparing = photo?.status === "preparing";

  const formRef = useRef<HTMLFormElement>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const selectService = (event: Event) => {
      const field = formRef.current?.elements.namedItem("service");
      if (field instanceof HTMLSelectElement) {
        field.value = (event as CustomEvent<string>).detail;
        setClientErrors(
          (current) => current && { ...current, service: undefined },
        );
      }
    };
    window.addEventListener(SELECT_SERVICE_EVENT, selectService);
    return () =>
      window.removeEventListener(SELECT_SERVICE_EVENT, selectService);
  }, []);

  useEffect(() => {
    if (state.status !== "idle" && state.status !== "invalid") {
      statusRef.current?.focus({ preventScroll: true });
      statusRef.current?.scrollIntoView({ block: "center" });
    }
  }, [state]);

  const setPhotoError = (message: string | undefined) =>
    setClientErrors((current) => ({ ...(current ?? {}), photo: message }));

  const choosePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return setPhoto(null);
    setPhotoError(undefined);
    setPhoto({ status: "preparing" });
    try {
      const small = await shrinkPhoto(file);
      setPhoto({ status: "ready", file: small, name: file.name });
    } catch {
      removePhoto();
      setPhotoError("We couldn’t read that photo. Please try a JPG or PNG.");
    }
  };

  const removePhoto = () => {
    if (photoRef.current) photoRef.current.value = "";
    setPhoto(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || preparing) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    // Send the reduced copy, never the original from the file field.
    formData.delete("photo");
    if (photo?.status === "ready") formData.set("photo", photo.file);

    const found = validateEnquiry(readEnquiry(formData));
    setClientErrors(found);

    const firstInvalid = enquiryFields.find((field) => found[field]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }
    startTransition(() => {
      setClientErrors(null);
      formAction(formData);
    });
  };

  /** Re-check a field once it has been flagged, so fixes clear straight away. */
  const recheck = (event: FormEvent<HTMLFormElement>) => {
    const field = (event.target as HTMLInputElement).name as EnquiryField;
    if (!enquiryFields.includes(field) || !errors[field]) return;
    const found = validateEnquiry(
      readEnquiry(new FormData(event.currentTarget)),
    );
    setClientErrors({ ...errors, [field]: found[field] });
  };

  if (state.status === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="py-10 outline-none"
      >
        <CircleCheck className="size-12 text-olive-700" aria-hidden="true" />
        <h3 className="heading-xl mt-5 text-[2.1rem]!">
          Thank you. Your request has been sent.
        </h3>
        <p className="lede mt-4 max-w-[46ch] text-stone-600">
          If you’d like to talk sooner, call{" "}
          <a
            href={business.phone.href}
            className="font-semibold whitespace-nowrap text-ink underline underline-offset-4"
          >
            {business.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  const describe = (field: EnquiryField, hasHint = false) => ({
    id: `enquiry-${field}`,
    name: field,
    defaultValue: state.values[field] ?? "",
    "aria-invalid": errors[field] ? (true as const) : undefined,
    "aria-describedby":
      [
        hasHint && `enquiry-${field}-hint`,
        errors[field] && `enquiry-${field}-error`,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
  });

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      onInput={recheck}
      noValidate
      aria-label="Request a free quote"
    >
      {(state.status === "not-configured" || state.status === "failed") && (
        <UndeliveredNotice
          ref={statusRef}
          reason={state.status}
          values={state.values}
        />
      )}

      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field field="name" label="Full name" error={errors.name}>
          <input
            {...describe("name")}
            type="text"
            required
            autoComplete="name"
            className={control}
          />
        </Field>
        <Field field="phone" label="Phone number" error={errors.phone}>
          <input
            {...describe("phone")}
            type="tel"
            required
            autoComplete="tel"
            className={control}
          />
        </Field>
        <Field field="email" label="Email address" error={errors.email}>
          <input
            {...describe("email")}
            type="email"
            required
            autoComplete="email"
            className={control}
          />
        </Field>
        <Field field="postcode" label="Postcode" error={errors.postcode}>
          <input
            {...describe("postcode")}
            type="text"
            required
            autoComplete="postal-code"
            autoCapitalize="characters"
            className={`${control} uppercase`}
          />
        </Field>
        <Field
          field="service"
          label="Type of fencing required"
          error={errors.service}
        >
          <SelectFrame>
            <select
              {...describe("service")}
              required
              className={`${control} appearance-none pr-11`}
            >
              <option value="" disabled>
                Choose an option
              </option>
              {enquiryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </SelectFrame>
        </Field>
        <Field
          field="length"
          label="Approximate fence length"
          optional
          hint="No tape measure? Count the panels."
          error={errors.length}
        >
          <span className="flex">
            <input
              {...describe("length", true)}
              type="text"
              inputMode="decimal"
              className={`${control} min-w-0 grow border-r-0`}
            />
            <SelectFrame className="shrink-0">
              <select
                name="lengthUnit"
                aria-label="Unit for fence length"
                defaultValue={state.values.lengthUnit ?? "metres"}
                className={`${control} w-32! appearance-none bg-stone-200 pr-9`}
              >
                {lengthUnits.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </SelectFrame>
          </span>
        </Field>
        <Field
          field="description"
          label="Project description"
          hint="What’s there now, and what would you like instead?"
          error={errors.description}
          wide
        >
          <textarea
            {...describe("description", true)}
            required
            rows={5}
            maxLength={3000}
            className={`${control} resize-y`}
          />
        </Field>

        <div className="sm:col-span-2">
          <p id="enquiry-photo-label" className="font-semibold">
            Photo of the fence or garden{" "}
            <span className="font-normal text-stone-600">(optional)</span>
          </p>
          <div className="mt-2 flex items-center border border-dashed border-ink/45 bg-white focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-timber-600">
            <label className="flex min-h-14 min-w-0 grow cursor-pointer items-center gap-3 px-4 py-3">
              <Camera className="size-5 shrink-0 text-timber-600" aria-hidden="true" />
              <span className="truncate" aria-live="polite">
                {photo?.status === "ready"
                  ? photo.name
                  : preparing
                    ? "Preparing your photo…"
                    : "Add a photo"}
              </span>
              <input
                ref={photoRef}
                type="file"
                name="photo"
                accept="image/jpeg,image/png,image/webp"
                aria-labelledby="enquiry-photo-label"
                aria-describedby={errors.photo ? "enquiry-photo-error" : undefined}
                onChange={choosePhoto}
                className="sr-only"
              />
            </label>
            {photo?.status === "ready" && (
              <button
                type="button"
                aria-label="Remove photo"
                onClick={removePhoto}
                className="grid size-14 shrink-0 place-items-center"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            )}
          </div>
          {errors.photo && (
            <p id="enquiry-photo-error" role="alert" className="mt-2 text-error">
              {errors.photo}
            </p>
          )}
        </div>
      </div>

      {/* Spam trap. Hidden from people and assistive technology. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        aria-disabled={pending || preparing}
        className={buttonClasses(
          "timber",
          "mt-8 min-h-15! w-full text-lg aria-disabled:opacity-70",
        )}
      >
        {pending ? "Sending your request…" : "Request My Free Quote"}
      </button>
      <p className="mt-4 text-stone-600">
        We only use your details to respond to your enquiry.
      </p>
    </form>
  );
}

const control =
  "block min-h-13 w-full border border-ink/45 bg-white px-4 py-3 text-base text-ink transition-colors hover:border-ink/75 focus:border-timber-600 focus:outline-2 focus:outline-offset-0 focus:outline-timber-600 aria-invalid:border-error aria-invalid:outline-error";

function SelectFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative block ${className}`}>
      {children}
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2"
        aria-hidden="true"
      />
    </span>
  );
}

function Field({
  field,
  label,
  optional,
  hint,
  error,
  wide,
  children,
}: {
  field: EnquiryField;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    // Side-by-side fields share rows, so controls line up whatever their hints.
    <div
      className={`grid content-start gap-y-2 ${
        wide ? "sm:col-span-2" : "sm:row-span-3 sm:grid-rows-subgrid"
      }`}
    >
      <div className="self-end">
        <label htmlFor={`enquiry-${field}`} className="font-semibold">
          {label}
          {optional && (
            <span className="font-normal text-stone-600"> (optional)</span>
          )}
        </label>
        {hint && (
          <p id={`enquiry-${field}-hint`} className="text-stone-600">
            {hint}
          </p>
        )}
      </div>
      {children}
      {error && (
        <p id={`enquiry-${field}-error`} className="text-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Says plainly that nothing was delivered, and offers a way that does work. */
function UndeliveredNotice({
  ref,
  reason,
  values,
}: {
  ref: Ref<HTMLDivElement>;
  reason: "not-configured" | "failed";
  values: Partial<Enquiry>;
}) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="mb-8 border-l-[6px] border-error bg-white p-6 outline-none"
    >
      <p className="text-lg font-semibold">Your request has not been sent.</p>
      <p className="mt-1.5 leading-relaxed text-stone-600">
        {reason === "not-configured"
          ? "Online requests aren’t connected yet, so please call instead. Everything you typed is still below."
          : "Something went wrong on our side. Please try again, or call us. Everything you typed is still below."}
      </p>
      <p className="mt-3 leading-relaxed text-stone-600">
        Handy for the call: {serviceLabel(values.service ?? "")}
        {values.length ? `, ${lengthLabel(values)}` : ""}, {values.postcode}.
      </p>
      <a
        href={business.phone.href}
        className={buttonClasses("timber", "mt-5 max-sm:w-full")}
      >
        <Phone className="size-4" aria-hidden="true" />
        Call {business.phone.display}
      </a>
    </div>
  );
}
