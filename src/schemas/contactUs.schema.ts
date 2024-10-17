import { SITE_URL } from "@/config";
import { BreadcrumbList } from "schema-dts";
import { organization, webSite } from "./common.schema";

const breadCrumbSchema: BreadcrumbList = {
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home Page",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Contact Theta Solutions",
      item: `${SITE_URL}/contact-us`,
    },
  ],
};

export const getContactUsSchema = () => {
  return {
    "@graph": [breadCrumbSchema, organization, webSite],
  };
};
