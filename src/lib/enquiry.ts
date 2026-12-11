import { enquiryOptions } from "@/content/services";

/** Shared by the browser and the server, so both apply the same rules. */

export const enquiryFields = [
  "name",
  "phone",
  "email",
  "postcode",
  "service",
  "length",
  "description",
] as const;

export type EnquiryField = (typeof enquiryFields)[number];
export type LengthUnit = "metres" | "feet" | "panels";
export type Enquiry = Record<EnquiryField, string> & { lengthUnit: LengthUnit };
export type EnquiryErrors = Partial<Record<EnquiryField | "photo", string>>;

export const lengthUnits: LengthUnit[] = ["metres", "feet", "panels"];

export type EnquiryState = {
  status: "idle" | "invalid" | "sent" | "not-configured" | "failed";
  errors: EnquiryErrors;
  values: Partial<Enquiry>;
};

export const initialEnquiryState: EnquiryState = {
  status: "idle",
  errors: {},
  values: {},
};

/** The browser shrinks photos below this before sending them. */
export const MAX_PHOTO_BYTES = 900_000;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UK_PHONE = /^(?:\+44|0044|0)\d{9,10}$/;
const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i;

const validators: Record<EnquiryField, (value: string) => string | undefined> = {
  name: (v) => {
    if (v.length < 2) return "Please enter your full name.";
    if (v.length > 100) return "Please keep your name under 100 characters.";
  },
  phone: (v) => {
    if (!v) return "Please enter a phone number.";
    if (!UK_PHONE.test(v.replace(/[\s()-]/g, "").replace(/^\+440/, "+44")))
      return "Please enter a UK phone number, for example 07700 900123.";
  },
  email: (v) => {
    if (!v) return "Please enter your email address.";
    if (v.length > 200 || !EMAIL.test(v))
      return "Please check the email address, for example name@example.com.";
  },
  postcode: (v) => {
    if (!v) return "Please enter the postcode for the property.";
    if (!UK_POSTCODE.test(v))
      return "Please enter a full UK postcode, for example NG1 5DT.";
  },
  service: (v) => {
    if (!enquiryOptions.some((option) => option.value === v))
      return "Please choose an option. “Not sure yet” is fine.";
  },
  length: (v) => {
    if (!v) return;
    if (!/^\d{1,4}(\.\d{1,2})?$/.test(v) || Number(v) === 0)
      return "Please enter a number, for example 12, or leave this blank.";
  },
  description: (v) => {
    if (v.length < 10) return "Please add a sentence or two about the job.";
    if (v.length > 3000) return "Please keep this under 3,000 characters.";
  },
};

export function readEnquiry(formData: FormData): Enquiry {
  const read = (field: string) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    phone: read("phone"),
    email: read("email"),
    postcode: read("postcode").toUpperCase(),
    service: read("service"),
    length: read("length"),
    lengthUnit:
      lengthUnits.find((unit) => unit === read("lengthUnit")) ?? "metres",
    description: read("description"),
  };
}

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of enquiryFields) {
    const error = validators[field](enquiry[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

/** The attached photo, or null when none was chosen. */
export function readPhoto(formData: FormData): File | null {
  const photo = formData.get("photo");
  return photo instanceof File && photo.size > 0 ? photo : null;
}

export function validatePhoto(photo: File | null): string | undefined {
  if (!photo) return;
  if (!PHOTO_TYPES.includes(photo.type))
    return "Please choose a JPG, PNG or WebP photo.";
  if (photo.size > MAX_PHOTO_BYTES)
    return "That photo is too large to send. Please choose a smaller one.";
}

export function serviceLabel(value: string) {
  return enquiryOptions.find((option) => option.value === value)?.label ?? value;
}

export function lengthLabel({ length, lengthUnit }: Partial<Enquiry>) {
  return length ? `${length} ${lengthUnit ?? "metres"}` : "Not given";
}
