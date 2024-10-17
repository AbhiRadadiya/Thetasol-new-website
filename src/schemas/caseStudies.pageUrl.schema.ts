import { SITE_URL } from "@/config";
import { BreadcrumbList, ImageObject, WebPage } from "schema-dts";
import { organization, webSite } from "./common.schema";

const caseStudiesWebPage = (url: string, name: string) => {
  return {
    "@type": "WebPage",
    "@id": `${SITE_URL}/case-study/${url}`,
    url: `${SITE_URL}/case-study/${url}`,
    name: `${name} - Theta Solutions`,
    isPartOf: {
      "@id": `${SITE_URL}`,
    },
    // primaryImageOfPage: {
    //   "@id": `${SITE_URL}/case-study/${url}#primaryimage`,
    // },
    // image: {
    //   "@id": `${SITE_URL}/case-study/${url}#primaryimage`,
    // },
    thumbnailUrl: "",
    datePublished: "2024-09-19T11:20:56+00:00",
    dateModified: "2024-09-19T12:37:25+00:00",
    breadcrumb: {
      "@id": `${SITE_URL}/case-study/${url}#breadcrumb`,
    },
    inLanguage: "en-US",
    potentialAction: [
      {
        "@type": "ReadAction",
        target: [`${SITE_URL}/case-study/${url}`],
      },
    ],
  } as WebPage;
};

const caseStudiesImageObject = (url: string, name: string) => {
  return {
    "@type": "ImageObject",
    inLanguage: "en-US",
    "@id": `${SITE_URL}/case-study/${url}#primaryimage`,
    url: `${SITE_URL}/case-study/${url}`, //! Update with the thumbnail url
    contentUrl: `${SITE_URL}/case-study/${url}`, //! Update with the thumbnail url
    width: "512",
    height: "512",
    caption: `${name}`,
  } as ImageObject;
};

const caseStudiesBreadCrumbList = (url: string, name: string) => {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/case-study/${url}#breadcrumb`,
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
      {
        "@type": "ListItem",
        position: 3,
        name: `${name}`,
        item: `${SITE_URL}/case-study/${url}`,
      },
    ],
  } as BreadcrumbList;
};

export const getCaseStudiesSchemas = (url: string, name: string) => {
  const webPage = caseStudiesWebPage(url, name);
  const imageObject = caseStudiesImageObject(url, name);
  const breadCrumb = caseStudiesBreadCrumbList(url, name);

  return {
    "@graph": [webPage, imageObject, organization, webSite, breadCrumb],
  };
};
