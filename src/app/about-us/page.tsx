import { SITE_URL } from "@/config";
import AboutUs from "@/views/AboutUs";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `About - Theta Solutions`,
    description:
      "Learn more about Theta Solutions, a top-tier software development company that provides custom software, web development, mobile app development, and digital transformation services. Our expert team delivers innovative technology solutions to help businesses thrive.",
    keywords:
      "about Theta Solutions, software development company, custom software experts, web development agency, mobile app development firm, digital transformation company, tech migration specialists, software innovation, technology consulting services, experienced software developers, about us, enterprise software solutions, software development team",
    robots: "index, follow",
    openGraph: {
      url: `${SITE_URL}/about-us`,
      type: "website",
      title: "About - Theta Solutions",
      description:
        "Meet Theta Solutions – a trusted partner in custom software, web development, and digital transformation. Our expert team of developers and designers is dedicated to helping businesses grow and innovate with cutting-edge technology solutions. Let's build something great together!",
      images: [
        {
          url: `${SITE_URL}/thetasol-website-image/thetasol-logo.webp`, //! Modify required
          width: 1200,
          height: 630,
          alt: "About - Theta Solutions",
          type: "jpeg",
        },
      ],
      locale: "en_US",
      siteName: "Theta Solutions",
    },
    twitter: {
      card: "",
      title: `About - Theta Solutions`,
      description:
        "Meet Theta Solutions – a trusted partner in custom software, web development, and digital transformation. Our expert team of developers and designers is dedicated to helping businesses grow and innovate with cutting-edge technology solutions. Let's build something great together!",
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
  return <AboutUs />;
};

export default page;
