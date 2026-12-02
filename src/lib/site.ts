import { businessInfo } from "@/data/business";

/** Prefixa o basePath do GitHub Pages. O next/image deste projeto não faz isso sozinho. */
export function publicAsset(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://arthurargerzilio.github.io/projeto-Cbb"
).replace(/\/$/, "");

export function addressLines() {
  const { address } = businessInfo;
  return {
    line1: address.street,
    line2: `${address.neighborhood} — ${address.city}/${address.state}`,
    line3: `CEP ${address.zipCode}`,
    query: `${address.street}, ${address.neighborhood}, ${address.city} - ${address.state}, ${address.zipCode}`,
  };
}

export function mapsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLines().query)}`;
}

export function mapsEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(addressLines().query)}&z=16&output=embed`;
}

export function phoneDigits(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("55") ? digits : `55${digits}`;
}

export function telHref(phone: string) {
  return `tel:+${phoneDigits(phone)}`;
}

export function whatsappHref(message: string) {
  return `https://wa.me/${businessInfo.social.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Olá! Gostaria de agendar um horário na MK Barbearia.";
