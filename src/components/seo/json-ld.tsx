import { businessHours, businessInfo, services, staff } from "@/data/business";
import { addressLines, phoneDigits, siteUrl } from "@/lib/site";

export function JsonLd() {
  const address = addressLines();
  const barber = staff[0];
  const data = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: businessInfo.name,
    description: businessInfo.description,
    url: siteUrl,
    image: `${siteUrl}/og.png`,
    telephone: `+${phoneDigits(businessInfo.phone)}`,
    email: businessInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessInfo.address.street,
      addressLocality: businessInfo.address.city,
      addressRegion: businessInfo.address.state,
      postalCode: businessInfo.address.zipCode,
      addressCountry: "BR",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.query)}`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: businessHours.monday.open,
        closes: businessHours.monday.close,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: businessHours.saturday.open,
        closes: businessHours.saturday.close,
      },
    ],
    employee: {
      "@type": "Person",
      name: barber.name,
      telephone: `+${phoneDigits(barber.phone)}`,
    },
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      name: service.name,
      description: service.description,
      price: service.price,
      priceCurrency: "BRL",
    })),
    sameAs: [businessInfo.social.instagramUrl, businessInfo.social.facebookUrl],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
