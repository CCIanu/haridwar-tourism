import { siteConfig } from "@/lib/config";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Varanasi",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    priceRange: "₹₹",
    areaServed: ["Haridwar", "Rishikesh", "Devprayag", "Varanasi", "Sarnath", "Ayodhya", "Prayagraj", "Vindhyachal", "Bodh Gaya", "Uttarakhand"],
    sameAs: [siteConfig.socialLinks.instagram, siteConfig.socialLinks.facebook, siteConfig.socialLinks.youtube],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
