import { SITE_URL } from "@/config";
import { BreadcrumbList, WebPage } from "schema-dts";
import { organization, webSite } from "./common.schema";

const caseStudyLandingPageWebPage: WebPage = {
  "@type": "WebPage",
  "@id": `${SITE_URL}/case-studies`,
  url: `${SITE_URL}/case-studies`,
  name: "Our Case Studies Reflect the Diverse Work Our Teams Can Deliver",
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
  datePublished: "2024-09-19T11:20:56+00:00",
  dateModified: "2024-09-19T12:37:25+00:00",
  description:
    "Showcasing Theta Solutions' success stories, by sharing some of the case studies of our recent bespoke software solutions delivered to clients.",
  breadcrumb: {
    "@id": `${SITE_URL}/case-studies/#breadcrumb`,
  },
  inLanguage: "en-US",
  potentialAction: [
    {
      "@type": "ReadAction",
      target: [`${SITE_URL}/case-studies`],
    },
  ],
};

const caseStudyLandingPageBreadCrumbList: BreadcrumbList = {
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}/case-studies/#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Case Studies",
      item: `${SITE_URL}/case-studies`,
    },
  ],
};

export const getCaseStudiesLandingPageSchema = () => {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      webSite,
      caseStudyLandingPageWebPage,
      caseStudyLandingPageBreadCrumbList,
    ],
  };
};
