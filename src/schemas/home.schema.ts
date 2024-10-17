import { CreativeWorkSeries, LocalBusiness } from "schema-dts";
import { organization, webSite } from "./common.schema";
import { SITE_URL } from "@/config";

// Local Business schema
const localBusiness: LocalBusiness = {
  "@type": "LocalBusiness",
  name: "Theta Solutions - Custom Software Development Company",
  image: `${SITE_URL}/thetasol-website-image/thetasol-logo.webp`,
  url: SITE_URL,
  telephone: "+91-7778882447",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    postalCode: "394101",
    addressRegion: "GJ",
    addressCountry: "IN",
    streetAddress:
      "G-26, Silver Business Point, NR. VIP Circle, Utran, Surat, Gujarat.",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "250",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 21.231901912481153,
    longitude: 72.86627781534087,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Monday",
      opens: "00:00",
      closes: "24:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Tuesday",
      opens: "00:00",
      closes: "24:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Wednesday",
      opens: "00:00",
      closes: "24:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Thursday",
      opens: "00:00",
      closes: "24:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "00:00",
      closes: "24:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/thetasoln/",
    "https://www.linkedin.com/company/theta-solution",
  ],
};

const creativeWorkSeries: CreativeWorkSeries = {
  "@type": "CreativeWorkSeries",
  name: "Theta Solutions - Custom Software Development Company",
  url: SITE_URL,
};

export { localBusiness, organization, creativeWorkSeries, webSite };
