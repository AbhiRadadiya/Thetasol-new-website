import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MainLayout from "@/components/MainLayout";
import { CDN_URL, SITE_URL } from "@/config";
import Script from "next/script";
// import tabIconLogo from "@/public/ThetaSol.png";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Custom Software Development Company | Theta Solutions",
  description:
    "Theta Solutions is a leading software development company specializing in custom software, mobile app development, web development, digital transformation, and UI/UX design. We deliver innovative, scalable, and secure technology solutions for businesses of all sizes.",
  keywords:
    "Theta Solutions, custom software development, web development services, mobile app development, digital transformation services, tech migration, UI/UX design, MVP development, enterprise software solutions, scalable software development, software consulting services, cloud-based solutions, full-stack development",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}`,
    siteName: "Theta Solutions",
    title: "Custom Software Development | Theta Solutions",
    description:
      "Discover how Theta Solutions empowers businesses with innovative, scalable, and secure software solutions. From custom software and mobile app development to digital transformation, we help you thrive in the digital age. Get in touch with us today to start your journey toward success!",
    images: [
      {
        url: `${CDN_URL}/thetasol-website-image/thetasol-logo.webp`,
        width: 200,
        height: 200,
        alt: "Theta Solutions",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thetasoftware",
    title: "Custom Software Development | Theta Solutions",
    description:
      "Theta Solutions offers innovative, scalable custom software solutions. Learn how we build enterprise-grade web and mobile apps.",
    images: [
      {
        url: `${CDN_URL}/thetasol-website-image/thetasol-logo.webp`,
        width: 200,
        height: 200,
        alt: "Theta Solutions",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/ThetaSol.png" sizes="any" />
        {/* canonical url */}
        <link rel="canonical" href={`${SITE_URL}`} />
        <Script
          id="hotjar"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:3859905,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`,
          }}
        />
      </head>
      <body className={inter.className}>
        <MainLayout> {children}</MainLayout>
      </body>
    </html>
  );
}
