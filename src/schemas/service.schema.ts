import { FAQPage, Question, WebPage } from "schema-dts";
import { organization, webSite } from "./home.schema";
import { SITE_URL } from "@/config";

const commonQuestions = (questions: Faqs) => {
  const { question, answer } = questions;
  return {
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  } as Question;
};

const FAQsSchema = (faqs: Faqs[]) => {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => commonQuestions(faq)),
  } as FAQPage;
};

const servicesWebPage: WebPage = {
  "@type": "WebPage",
  "@id": `${SITE_URL}/about-us`,
  url: `${SITE_URL}/about-us`,
  name: "Skilled Leaders, Developers, Coders, Testers, and Experts Under Single Roof",
  isPartOf: {
    "@id": `${SITE_URL}`,
  },
  datePublished: "2024-09-19T11:20:56+00:00",
  dateModified: "2024-09-19T12:37:25+00:00",
  description:
    "If you are in search of experienced software developers, coders, testers, etc. resources that work as dedicated individuals or teams then we are the perfect find",
  breadcrumb: {
    "@id": `${SITE_URL}/about-us/#breadcrumb`,
  },
  inLanguage: "en-US",
  potentialAction: [
    {
      "@type": "ReadAction",
      target: [`${SITE_URL}/about-us`],
    },
  ],
};

const servicesBreadCrumb = {
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}/about-us/#breadcrumb`,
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
      name: "Our Team",
    },
  ],
};

const serviceSchemas = (faqs: Faqs[]) => {
  return {
    "@graph": [
      organization,
      webSite,
      servicesWebPage,
      servicesBreadCrumb,
      FAQsSchema(faqs as Faqs[]),
    ],
  };
};

export { FAQsSchema, serviceSchemas };
