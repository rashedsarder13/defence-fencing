import "server-only";

import { type Enquiry, lengthLabel, serviceLabel } from "@/lib/enquiry";

export type DeliveryResult = "sent" | "not-configured" | "failed";

const TIMEOUT_MS = 10_000;

/**
 * Sends an enquiry to whichever destination is configured through environment
 * variables (see .env.example). Reports "sent" only when the destination
 * accepted it.
 */
export async function deliverEnquiry(
  enquiry: Enquiry,
  photo: File | null,
): Promise<DeliveryResult> {
  const {
    CONTACT_WEBHOOK_URL,
    RESEND_API_KEY,
    CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL,
  } = process.env;

  try {
    const attachment = photo && {
      filename: photo.type === "image/jpeg" ? "fence-photo.jpg" : photo.name,
      content: Buffer.from(await photo.arrayBuffer()).toString("base64"),
    };

    if (RESEND_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL) {
      return await post(
        "https://api.resend.com/emails",
        {
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: enquiry.email,
          subject: `Quote request: ${serviceLabel(enquiry.service)} (${enquiry.postcode})`,
          text: formatEnquiry(enquiry),
          ...(attachment && { attachments: [attachment] }),
        },
        { Authorization: `Bearer ${RESEND_API_KEY}` },
      );
    }

    if (CONTACT_WEBHOOK_URL) {
      return await post(CONTACT_WEBHOOK_URL, {
        name: enquiry.name,
        phone: enquiry.phone,
        email: enquiry.email,
        postcode: enquiry.postcode,
        service: serviceLabel(enquiry.service),
        length: lengthLabel(enquiry),
        description: enquiry.description,
        ...(attachment && { photo: attachment }),
      });
    }
  } catch (error) {
    console.error("Enquiry delivery failed:", error);
    return "failed";
  }

  return "not-configured";
}

async function post(
  url: string,
  body: unknown,
  headers: Record<string, string> = {},
): Promise<DeliveryResult> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    console.error(`Enquiry destination responded with ${response.status}`);
    return "failed";
  }
  return "sent";
}

function formatEnquiry(enquiry: Enquiry) {
  return [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email}`,
    `Postcode: ${enquiry.postcode}`,
    `Type of fencing: ${serviceLabel(enquiry.service)}`,
    `Approximate length: ${lengthLabel(enquiry)}`,
    "",
    enquiry.description,
  ].join("\n");
}
