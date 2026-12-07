import { normalizeSiteOrigin } from "@/lib/site-origin";

function getSiteUrl(): string | undefined {
  return normalizeSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL, process.env.NODE_ENV === "production");
}

export const siteConfig = {
  businessName: "Varanasi Spiritual & Tourism Services",
  businessShortName: "Varanasi Tourism",
  phone: "+91 7985348413",
  whatsappNumber: "+917985348413",
  email: "anuragbuddha123@gmail.com",
  address: "Godowlia, Varanasi, Uttar Pradesh 221001, India",
  siteUrl: getSiteUrl(),
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
};

export const pageLinks = {
  home: "/",
  tours: "/tours",
  cabRental: "/cab-rental",
  tempoTraveller: "/tempo-traveller",
  boatRides: "/boat-rides",
  guides: "/tour-guides",
  destinations: "/destinations",
  travelGuide: "/travel-guide",
  blog: "/blog",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
};

export function getWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}?text=${encoded}`;
}

export function getCallLink(): string {
  return `tel:${siteConfig.phone.replace(/\s/g, "")}`;
}
