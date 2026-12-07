import { getWhatsAppLink, siteConfig } from "@/lib/config";

export function buildServiceMessage(service: string, details = "") {
  const baseMessage = `Hello, I am interested in ${service}. Please share availability, itinerary and price.`;
  return getWhatsAppLink(details ? `${baseMessage} ${details}` : baseMessage);
}

export function buildCabMessage(vehicle: string, tripType: string) {
  return getWhatsAppLink(
    `Hello, I would like to enquire about a ${vehicle} for ${tripType} in Varanasi. Please share availability and fare.`
  );
}

export function buildGuideMessage(language: string = "English") {
  return getWhatsAppLink(
    `Hello, I would like to hire a ${language}-speaking guide in Varanasi. Please share availability and pricing.`
  );
}

export function buildTripMessage(packageName: string) {
  return getWhatsAppLink(
    `Hello, I am interested in the ${packageName}. Please share availability, itinerary and price.`
  );
}

export function buildContactMessage(subject: string) {
  return getWhatsAppLink(`Hello, I would like to enquire about ${subject}.`);
}

export const contactLinks = {
  whatsapp: getWhatsAppLink(`Hello, I would like to plan a Varanasi trip.`),
  call: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
};
