import React from "react";
import MailIcon from "../../../public/static/images/mail.svg";
import ContactIcon from "../../../public/static/images/contact.svg";
import ContactUsForm from "./ContactUsForm";

import Image from "next/image";
import Link from "next/link";
import StructureSchemaLoad from "@/components/common/StructureSchemaLoad";
import { getContactUsSchema } from "@/schemas/contactUs.schema";

const ContactUs = () => {
  const listItems = [
    "Try Our Services for a Week with No Obligation",
    "Receive Daily Progress Reports",
    "Ongoing Mentorship from Experienced Leaders",
    "Confidentiality Secured with NDA",
    "Commitment to Exceeding Delivery Expectations",
    "Weekly Feedback Sessions with Your Team",
  ];

  return (
    <>
      <StructureSchemaLoad schemas={getContactUsSchema()} />
      <div className="container text-white mb-[68px] md:mb-[100px] px-0 md:px-8">
        <p className="md:leading-[6rem] text-[30px] md:text-xl text-black font-medium text-center m-[30px] lg:m-[50px] font-brockmann">
          Let’s Collaborate and Work Together
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black px-6 md:px-0 mt-[50px]">
          <div className="flex flex-col items-start">
            <div className="flex items-start">
              <div className="text-lg leading-relaxed max-w-full box-border sm:text-lg">
                <div className="max-sm:py-6 flex-col justify-start items-start gap-[50px] max-md:gap-3 inline-flex max-sm:pt-0">
                  <ul className="flex-col justify-start items-start md:gap-4 lg:gap-6 max-sm:gap-[14px] flex list-disc pl-[31px] font-brockmann">
                    {listItems.map((item, i) => (
                      <li
                        key={i}
                        className="text-neutral-900 lg:text-2xl max-sm:text-[20px] max-sm:leading-[30px] max-sm:tracking-[0.4px] leading-9 tracking-wide mr-1"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex-col justify-start items-start gap-4 max-sm:gap-2 flex   ">
                    <div className="flex-col justify-start items-start gap-6 flex">
                      <Link
                        aria-label="+91-7778882447"
                        className=" justify-start items-center gap-4 inline-flex cursor-pointer"
                        href="tel:+91-7778882447"
                      >
                        <div className="p-2 bg-amber-300 rounded-3xl shadow border border-neutral-900 justify-start items-start gap-2.5 flex">
                          <Image
                            alt="image"
                            loading="lazy"
                            width={24}
                            height={24}
                            className="max-sm:w-[20px] max-sm:h-[20px]"
                            src={ContactIcon}
                          />
                        </div>
                        <h2 className="grow shrink basis-0 text-neutral-900 text-2xl max-sm:text-[18px] max-sm:leading-[27px] max-sm:tracking-[0.36px] font-bold  leading-9 tracking-wide">
                          (+91) 777-888-2447
                        </h2>
                      </Link>
                      <Link
                        aria-label="contact@thetasol.com"
                        className=" justify-start items-center gap-4 inline-flex cursor-pointer"
                        href="mailto:contact@thetasol.com"
                      >
                        <div className="p-2 bg-amber-300 rounded-3xl shadow border border-neutral-900 justify-start items-start gap-2.5 flex">
                          <Image
                            alt="image"
                            loading="lazy"
                            width={24}
                            height={24}
                            className="max-sm:w-[20px] max-sm:h-[20px]"
                            src={MailIcon}
                          />
                        </div>
                        <h2 className="grow shrink basis-0 text-neutral-900 text-2xl max-sm:text-[18px] max-sm:leading-[27px] max-sm:tracking-[0.36px] font-bold  leading-9 tracking-wide">
                          contact@thetasol.com
                        </h2>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ContactUsForm />
        </div>
      </div>
    </>
  );
};

export default ContactUs;
