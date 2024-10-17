"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import LocationIcon from "../../../public/static/images/LocationIcon.svg";
import DirectionIcon from "../../../public/static/images/Directionicon.svg";
import WhatsappIcon from "../../../public/static/images/Whatsapp.svg";
import MailIcon from "../../../public/static/images/Email.svg";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_TECHNOLOGIES,
  SERVICES,
  SOCIAL_ICONS,
} from "@/utils";
import Link from "next/link";
import CommonButton from "../common/CommonButton";
import IconButton from "../common/IconButton";
import { CDN_URL, SITE_URL } from "@/config";

const Footer = () => {
  const [showContent, setShowContent] = useState(false);
  let scrollTimeout: any = null;

  const date = new Date();
  const YEAR = date.getFullYear();

  const handleScroll = () => {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }

    scrollTimeout = setTimeout(() => {
      setShowContent(true);
    }, 300);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, []);

  return (
    <>
      <div
        className={`z-50 transition-transform duration-700 ease-out ${
          showContent ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ overflow: "hidden" }}
      >
        <div className="bg-secondary container rounded-t-[24px] p-6 md:p-[44px] w-[80vw] md:w-[90vw]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-9 text-center text-white">
              <h2 className="text-[22px] md:text-[42px] font-brockmann mb-[18px] md:mb-0">
                Let’s make something amazing together
              </h2>
              <p className="text-[14px] md:text-base">
                We prioritize Customer Satisfaction, Transparency, and
                Innovation to serve you better.
              </p>
            </div>
            <div className="col-span-12 md:col-span-3 flex items-center justify-center md:justify-start">
              <CommonButton
                title="Get in Touch"
                color="white"
                className="whitespace-nowrap"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="text-secondary bg-[#F1F1F1] rounded-t-[24px] md:rounded-t-[72px] pt-10 px-6 md:pt-[60px] relative">
        <div className="container md:px-8">
          <div className="flex flex-col md:flex-row gap-6 md:gap-9 pb-6 md:pb-10 border-b border-secondary">
            <div className="flex flex-col gap-6 md:gap-8 max-w-full md:max-w-sm">
              <div>
                <Image
                  src={`${CDN_URL}/thetasol-website-image/thetasol-logo.webp`}
                  alt=""
                  height={36}
                  width={140}
                  loading="lazy"
                />
              </div>
              <div>
                <h2 className="text-[22px] md:text-4xl text-dark font-medium font-brockmann">
                  Ready to discuss your next Project?
                </h2>
              </div>
              <div>
                <CommonButton title="Schedule a Call" className="w-[6/12]" />
              </div>
              <div className="flex flex-col gap-4 md:gap-6">
                <div className="text-base md:text-lg flex items-start gap-2 md:gap-3">
                  <Image
                    src={LocationIcon}
                    alt=""
                    width={22}
                    height={22}
                    loading="lazy"
                  />
                  <div className="flex items-center gap-2">
                    <p className="max-w-full md:max-w-60">
                      G-26, Silver Business Point, Nr. VIP Circle, Utran, Surat,
                      Gujarat - 394101.
                    </p>
                    <Link
                      href="https://maps.app.goo.gl/89iAG7QZAaNzfgtp8"
                      target="_blank"
                      aria-label="address"
                    >
                      <Image
                        src={DirectionIcon}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        className="lg:w-5 max-sm:w-7"
                      />
                    </Link>
                  </div>
                </div>
                <div className="text-base md:text-lg flex items-center gap-2 md:gap-3">
                  <Image
                    src={WhatsappIcon}
                    alt=""
                    width={22}
                    height={22}
                    loading="lazy"
                  />
                  <p>(+91) 777 888 2447</p>
                </div>
                <div className="text-base md:text-lg flex items-center gap-2 md:gap-3">
                  <Image
                    src={MailIcon}
                    alt=""
                    width={22}
                    height={22}
                    loading="lazy"
                  />
                  <p>contact@thetasol.com</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap md:flex-row justify-between w-full gap-y-6">
              <div className="w-full md:w-auto md:mb-0">
                <h3 className="text-[18px] md:text-3xl text-black mb-[10px] md:mb-5 font-brockmann">
                  Our Services
                </h3>
                <div className="flex flex-col gap-[10px] md:gap-5">
                  {SERVICES.map((service, i) => (
                    <Link
                      key={i}
                      className="text-[14px] md:text-lg text-start hover:animate-slideIn hover:text-sky"
                      href={`/services/${service.slug}`}
                    >
                      {service.service}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[18px] md:text-3xl text-black mb-3 md:mb-5 font-brockmann">
                  Technologies
                </h3>
                <div className="flex flex-col gap-[10px] md:gap-5">
                  {FOOTER_TECHNOLOGIES.map((tech, i) => (
                    <p key={i} className="text-base md:text-lg">
                      {tech}
                    </p>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[18px] md:text-3xl text-black mb-3 md:mb-5 font-brockmann">
                  Quick Links
                </h3>
                <div className="flex flex-col gap-[10px] md:gap-5">
                  {FOOTER_QUICK_LINKS.map((item, i) => (
                    <Link
                      key={i}
                      href={item.path}
                      className="text-base md:text-lg hover:animate-slideIn hover:text-sky"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="mt-6 md:mt-14 flex gap-2.5">
                  {SOCIAL_ICONS.map((icon, i) => (
                    <IconButton
                      key={i}
                      imageSrc={icon.imageSrc}
                      altText={icon.altText}
                      path={icon.path}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="py-4 md:py-6 flex flex-col md:flex-row justify-between">
            <p className="text-[14px] text-secondary">
              © <span>{YEAR}</span> All Rights Reserved -
              <Link href={`${SITE_URL}`} className="text-sky font-medium">
                ThetaSol<sup>n</sup>
              </Link>
            </p>
            <div className="flex gap-3 text-[14px] text-secondary">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-and-conditions">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-secondary text-[40px] md:text-[80px] text-transparent tracking-widest flex justify-around font-brockmann">
        <div className="overflow-hidden whitespace-nowrap group">
          <div
            className="flex gap-24 md:gap-56"
            style={{
              animation: `marquee-alternate 10s linear infinite`,
              WebkitTextStroke: "2px white",
            }}
          >
            <span>LET&apos;S CONNECT </span>
            <span>LET&apos;S CONNECT </span>
            <span>LET&apos;S CONNECT </span>
            <span>LET&apos;S CONNECT </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
