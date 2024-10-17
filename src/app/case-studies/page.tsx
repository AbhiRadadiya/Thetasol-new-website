import React from "react";
import CaseStudiesLandingPage from "@/views/CaseStudies/LandingPage";
import { Metadata } from "next";
import { SITE_URL } from "@/config";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Case Studies | Success Stories | Theta Solutions`,
    description:
      "Explore the success stories of Theta Solutions. Our case studies showcase innovative, custom software solutions for various industries. See how we deliver results.",
    keywords:
      "case studies, software development case studies, mobile app development success stories, custom software development case studies, web development case studies, digital transformation success stories, Theta Solutions case studies, proven software solutions, technology success stories, enterprise software case studies",
    robots: "index, follow",
    openGraph: {
      url: `${SITE_URL}/case-studies`,
      type: "website",
      title: "Case Studies | Success Stories | Theta Solutions",
      description:
        "Discover how Theta Solutions has helped businesses grow with innovative technology solutions. Explore our case studies in custom software development, mobile app development, and digital transformation to see real-world results.",
      images: [
        {
          url: `${SITE_URL}/thetasol-website-image/thetasol-logo.webp`, //! Modify required
          width: 1200,
          height: 630,
          alt: "Case Studies | Success Stories | Theta Solutions",
          type: "jpeg",
        },
      ],
      locale: "en_US",
      siteName: "Theta Solutions",
    },
    twitter: {
      card: "summary_large_image",
      title: `Case Studies | Success Stories | Theta Solutions`,
      description:
        "Discover how Theta Solutions has helped businesses grow with innovative technology solutions. Explore our case studies in custom software development, mobile app development, and digital transformation to see real-world results.",
      images: [
        {
          url: `${SITE_URL}/thetasol-website-image/thetasol-logo.webp`, //! Modify required
          width: 1200,
          height: 630,
          alt: "Case Studies - Theta Solutions",
        },
      ],
      site: "@thetasoftware",
    },
  } as Metadata;
}

const Page = () => {
  return <CaseStudiesLandingPage />;
};

export default Page;
