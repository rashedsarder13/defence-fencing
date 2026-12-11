"use server";

import { deliverEnquiry } from "@/lib/deliver-enquiry";
import {
  type EnquiryState,
  readEnquiry,
  readPhoto,
  validateEnquiry,
  validatePhoto,
} from "@/lib/enquiry";

export async function submitEnquiry(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const values = readEnquiry(formData);
  const photo = readPhoto(formData);
  const errors = validateEnquiry(values);
  const photoError = validatePhoto(photo);
  if (photoError) errors.photo = photoError;

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  // Hidden field that only automated submissions fill in.
  if (formData.get("website")) {
    return { status: "failed", errors: {}, values };
  }

  const status = await deliverEnquiry(values, photo);
  return { status, errors: {}, values: status === "sent" ? {} : values };
}
