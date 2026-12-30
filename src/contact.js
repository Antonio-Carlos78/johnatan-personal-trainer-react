import { profile } from "./data/content";

export const hasWhatsApp = /^[1-9]\d{9,14}$/.test(profile.whatsapp);
export const whatsappLink = (message) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`;

// Eventos locais para integração com o Google Tag Manager.
export function track(event, details = {}) {
  window.dataLayer ??= [];
  window.dataLayer.push({ event, ...details });
}
