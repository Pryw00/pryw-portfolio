/**
 * Keeps the email and phone out of the HTML as plain text, so scrapers and
 * spam bots that read the page source don't find them. At build time each value
 * is XOR-ed with a short key and base64-encoded ("sealed"); the page shows a
 * masked version and `scripts/contact.ts` opens the real value only on click.
 */
import { getProfile } from "./profile";

const KEY = "pryw";

export function seal(value: string): string {
  const bytes = [...value].map(
    (c, i) => c.charCodeAt(0) ^ KEY.charCodeAt(i % KEY.length),
  );
  return Buffer.from(bytes).toString("base64");
}

/** "prywdev@gmail.com" → "pr•••@gmail.com" */
function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  return `${local.slice(0, 2)}•••@${domain}`;
}

/** "+593 97 883 3504" → "+593 •• ••• 3504" */
function maskPhone(phone: string): string {
  const parts = phone.split(" ");
  return parts
    .map((p, i) => (i === 0 || i === parts.length - 1 ? p : "•".repeat(p.length)))
    .join(" ");
}

const { email, phone } = getProfile("es").contact;

export const contact = {
  email: { sealed: seal(email), masked: maskEmail(email) },
  phone: { sealed: seal(phone.replace(/\s/g, "")), masked: maskPhone(phone) },
  whatsapp: { sealed: seal(phone.replace(/\D/g, "")) },
};
