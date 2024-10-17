import React from "react";
import Service from "@/views/service";
import { Metadata } from "next";
import { CDN_URL, SITE_URL } from "@/config";
import { SERVICES } from "@/utils";

export async function generateMetadata({
  params,
}: SeoProps): Promise<Metadata> {
  const { slug } = params;
  // Use absolute URL for server-side fetch
  const service = SERVICES.find((service) => service.slug === params.slug);

  if (!service) {
    throw new Error("Failed to fetch case study data");
  }

  return {
    title: `${service.heroTitle} - Theta Solutions`,
    description: service.metaDescription,
    keywords: service.metaKeywords,
    robots: "index, follow",
    openGraph: {
      url: `${SITE_URL}/services/${slug}`,
      type: "website",
      title: `${service.heroTitle} : Theta Solutions`,
      description: service.metaDescription,
      images: [
        {
          url: service.metaImage
            ? `${CDN_URL}/${service.metaImage}`
            : `${CDN_URL}/thetasol-website-image/thetasol-logo.webp`,
          width: 1200,
          height: 630,
          alt: "Case Studies - Theta Solutions",
          type: "jpeg",
        },
      ],
      locale: "en_US",
      siteName: `${SITE_URL}/services/${slug}`,
    },
    twitter: {
      card: "",
      title: `${service.heroTitle}`,
      description: service.metaDescription,
      images: [
        {
          url: service.metaImage
            ? `${CDN_URL}/${service.metaImage}`
            : `${CDN_URL}/thetasol-website-image/thetasol-logo.webp`,
          width: 1200,
          height: 630,
          alt: "Theta Solutions",
        },
      ],
    },
  } as Metadata;
}

const Page = ({ params }: { params: { slug: string } }) => {
  return <Service params={params} />;
};

export default Page;
