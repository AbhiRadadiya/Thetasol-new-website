import { CDN_URL, SITE_URL } from "@/config";
import { CaseStudy } from "@/types/CaseStudies.type";
import CaseStudies from "@/views/CaseStudies/CaseStudiesPage";

import { Metadata } from "next";
import React, { Suspense } from "react";

export async function generateMetadata({
  params,
}: SeoProps): Promise<Metadata> {
  const { slug } = params;
  // Use absolute URL for server-side fetch
  const response = await fetch(`${SITE_URL}/api/case-study/${slug}`);

  if (!response.ok) {
    throw new Error("Failed to fetch case study data");
  }

  const { data }: { data: CaseStudy } = await response.json();

  return {
    title: `${data.metaTitle} : Case Study `,
    description: data.metaDescription,
    keywords: data.metaKeywords,
    robots: "index, follow",
    openGraph: {
      url: `${SITE_URL}/case-studies/${slug}`,
      type: "website",
      title: `${data.metaTitle} : Case Study `,
      description: data.metaDescription,
      images: [
        {
          url: `${CDN_URL}/${data.metaImage}`,
          width: 1200,
          height: 630,
          alt: "Case Studies - Theta Solutions",
          type: "jpeg",
        },
      ],
      locale: "en_US",
      siteName: `${SITE_URL}/case-studies/${slug}`,
    },
    twitter: {
      card: "",
      title: `${data.metaTitle} : Case Study`,
      description: data.metaDescription,
      images: [
        {
          url: data.metaImage
            ? `${CDN_URL}/${data.metaImage}`
            : `${CDN_URL}/thetasol-website-image/thetasol-logo.webp`,
          width: 1200,
          height: 630,
          alt: "Case Studies - Theta Solutions",
        },
      ],
    },
  } as Metadata;
}

const Page = ({ params }: { params: { slug: string } }) => {
  return <CaseStudies params={params} />;
};

export default Page;
