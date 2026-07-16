import { club, faqs, reviewSummary } from "../../lib/site";

/** JSON-LD yap\u0131sal veri: HealthClub/LocalBusiness + FAQPage + BreadcrumbList. */
export function StructuredData() {
  const healthClub = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: club.name,
    description:
      "Mersin, T\u00fcrkiye'de l\u00fcks fitness merkezi. Ki\u015fisel antrenman, grup dersleri, premium ekipman ve beslenme ko\u00e7lu\u011fu sunar.",
    url: "https://armyfitnessclub.com",
    telephone: club.phone,
    image: "https://armyfitnessclub.com/assets/hero-a.jpg",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "K\u0131br\u0131s Caddesi No:120",
      addressLocality: "Mezitli",
      addressRegion: "Mersin",
      addressCountry: "TR",
    },
    geo: { "@type": "GeoCoordinates", latitude: 36.8128, longitude: 34.6335 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "06:00",
        closes: "24:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "07:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "08:00",
        closes: "22:00",
      },
    ],
    sameAs: [club.instagram, club.facebook, club.youtube, club.tiktok],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(reviewSummary.average),
      reviewCount: String(reviewSummary.count),
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Anasayfa", item: "https://armyfitnessclub.com/" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(healthClub) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
