import { CDN_URL, SITE_URL } from "@/config";
import { Organization, WebSite } from "schema-dts";

// Organization schema
const organization: Organization = {
  "@type": "Organization",
  name: "Theta Solutions - Custom Software Development Company",
  url: SITE_URL,
  logo: `${CDN_URL}/thetasol-website-image/thetasol-logo.webp`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-7778882447",
    contactType: "customer service",
    contactOption: "TollFree",
    areaServed: "IN",
    availableLanguage: "en",
  },
  sameAs: [
    "https://www.instagram.com/thetasoln/",
    "https://www.linkedin.com/company/theta-solution/",
    "https://www.facebook.com/thetasoln/",
  ],
};

const webSite: WebSite = {
  "@type": "WebSite",
  name: "Theta Solutions - Custom Software Development Company",
  url: SITE_URL
};

export { organization, webSite };
