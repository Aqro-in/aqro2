import { site } from "@/content/site";

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
};

const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "",
};

export function isEmailJsConfigured(): boolean {
  return Boolean(
    emailJsConfig.serviceId &&
      emailJsConfig.templateId &&
      emailJsConfig.publicKey
  );
}

/**
 * Sends a contact enquiry directly through EmailJS (@emailjs/browser).
 * Loaded lazily on submit so the EmailJS SDK adds zero bytes to initial page load.
 */
export async function sendContactViaEmailJs(payload: ContactPayload): Promise<void> {
  if (!isEmailJsConfigured()) {
    throw new Error("EmailJS environment variables are not configured.");
  }

  const emailjs = (await import("@emailjs/browser")).default;

  const templateParams: Record<string, string> = {
    from_name: payload.name,
    name: payload.name,
    from_email: payload.email,
    email: payload.email,
    reply_to: payload.email,
    phone: payload.phone || "Not provided",
    company: payload.company || "Not provided",
    service: payload.service,
    budget: payload.budget || "Prefer not to say",
    message: payload.message,
    to_email: site.contact.email,
    site_url: site.url,
    submitted_at: new Date().toISOString(),
  };

  await emailjs.send(
    emailJsConfig.serviceId,
    emailJsConfig.templateId,
    templateParams,
    { publicKey: emailJsConfig.publicKey }
  );
}
