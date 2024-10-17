import { SITE_URL } from "@/config";
import ContactUs from "@/views/ContactUs";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Contact Us - Theta Solutions`,
    description: `Get in touch with Theta Solutions today. Whether you need custom software development, web development, mobile app development, or digital transformation services, our team is ready to assist you. Contact us for a consultation.`,
    keywords:
      "contact Theta Solutions, contact software development company, contact mobile app developers, contact web development company, software development consultation, contact custom software developers, contact digital transformation services, contact tech experts, get in touch with Theta Solutions, software consultation",
    robots: "index, follow",
    openGraph: {
      url: `${SITE_URL}/about-us`,
      type: "article",
      title: "Contact Us - Theta Solutions",
      description: `Have questions about custom software development, web development, or mobile app solutions? Contact Theta Solutions for expert consultation. Let’s discuss how we can help transform your business with innovative technology solutions.`,
      images: [
        {
          url: `${SITE_URL}/thetasol-website-image/thetasol-logo.webp`, //! Modify required
          width: 1200,
          height: 630,
          alt: "Contact Us - Theta Solutions",
          type: "jpeg",
        },
      ],
      locale: "en_US",
      siteName: "Theta Solutions",
    },
    twitter: {
      card: "",
      title: `Contact Us - Theta Solutions`,
      description: `Have questions about custom software development, web development, or mobile app solutions? Contact Theta Solutions for expert consultation. Let’s discuss how we can help transform your business with innovative technology solutions.
`,
      images: [
        {
          url: `${SITE_URL}/thetasol-website-image/thetasol-logo.webp`, //! Modify required
          width: 1200,
          height: 630,
          alt: "Case Studies - Theta Solutions",
        },
      ],
    },
  } as Metadata;
}

const page = () => {
  return <ContactUs />;
};

export default page;
