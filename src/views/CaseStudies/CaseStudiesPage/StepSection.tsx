"use client";

import Image from "next/image";
import React, { useRef } from "react";

const StepSection = () => {
  const ourStoryRef = useRef(null);
  const ourValuesRef = useRef(null);

  const scrollToRef = (ref: React.RefObject<any>) => {
    window.scrollTo({
      top: ref.current.offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <div className="container px-[18px]">
        <div className="flex gap-[50px] mb-20 pt-7">
          <div className="w-[30%] 2xl:block xl:block lg:block md:hidden h-full !sticky top-[5px] sm:hidden hidden pt-[120px]">
            <div className="rounded border-2 mb-7 border-[#141518] bg-white p-6 box-shadow-icon-hero">
              <a
                className=" py-2 px-4 flex flex-col border text-[18px] text-[#454B53] hover:text-[#141518]  hover:border mb-2 cursor-pointer hover:border-solid hover:border-[#141518] box-shadow-hover hover:rounded-lg !hover:bg-white border border-[#141518] shadowww rounded-lg "
                onClick={() => scrollToRef(ourStoryRef)}
              >
                Our Story
              </a>
              <a
                className=" py-2 px-4 flex flex-col border text-[18px] text-[#454B53] hover:text-[#141518]  hover:border mb-2 cursor-pointer hover:border-solid hover:border-[#141518] box-shadow-hover hover:rounded-lg !hover:bg-white border-transparent"
                onClick={() => scrollToRef(ourValuesRef)}
              >
                Our Values
              </a>
            </div>
            <a aria-label="sider-btn" href="/contact/">
              <button className="common-btn w-full">Let’s work together</button>
            </a>
          </div>
          <div className="lg:w-[70%] sm:w-full w-full text-secondary">
            <div className="pt-[120px] max-md:pt-[70px]" ref={ourStoryRef}>
              <div className="p-12 max-md:py-10 max-md:px-6 rounded border-2 border-solid border-[#141518] bg-[#DDE9F2] flex  2xl:flex-row xl:flex-row lg:flex-row md:flex-col sm:flex-col flex-col gap-[48px] max-md:gap-6  ">
                <Image
                  alt="SolGuruz-logo-big"
                  loading="lazy"
                  width={179}
                  height={272}
                  decoding="async"
                  data-nimg={1}
                  className="2xl:h-[272px] xl:h-[272px] lg:h-[272px] md:h-[114px] sm:h-[114px] h-[114px] 2xl:w-auto xl:w-auto lg:w-auto md:w-[75px] sm:w-[75px] w-[75px] max-lg:mx-auto"
                  style={{ color: "transparent" }}
                  src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-our-story.svg"
                />
                <div>
                  <p className="text-[36px] mb-4 text-netural-900 font-black font-size-36 mb-10px max-lg:!mx-auto !w-fit max-sm:text-[28px]">
                    Our Story
                  </p>
                  <p className="text-nutral-800 text-[20px] font-medium leading-[30px] max-md:!text-base max-sm:leading-6">
                    SolGuruz® is the result of a passionate group of individuals
                    driven by a common goal - to create innovative software
                    solutions. Our team members have diverse industry
                    backgrounds and bring over 10 years of experience. They have
                    held senior positions in companies ranging from startups to
                    Fortune 500 brands.
                  </p>
                  &nbsp;
                  <p className="text-nutral-800 text-[20px] font-medium leading-[30px] max-md:!text-base max-sm:leading-6">
                    Our combined experiences have helped us develop a unique
                    approach to software development. We prioritize deep
                    expertise, integrity, dependability, and transparency in
                    everything we do. This approach has enabled us to create
                    software solutions that have helped our clients achieve
                    their business goals.
                  </p>
                  &nbsp;
                  <p className="text-nutral-800 text-[20px] font-medium leading-[30px] max-md:!text-base max-sm:leading-6 mb-12">
                    At SolGuruz®, we are committed to providing our clients with
                    high-quality software solutions tailored to their needs. We
                    work closely with our clients to understand their business
                    requirements and provide customized solutions that help them
                    achieve their objectives. Our team is passionate about what
                    we do, and we strive to exceed our clients expectations in
                    every project we undertake.
                  </p>
                  <a href="/contact/">
                    <button
                      type="button"
                      className="common-btn bg-[#71AAFF] max-lg:!w-full"
                    >
                      Let’s work together
                    </button>
                  </a>
                </div>
              </div>
            </div>
            <div ref={ourValuesRef} className=" pt-[120px]  max-md:pt-[70px]">
              <div className="gap-4 inline-flex  max-sm:hidden">
                <div className=" grow shrink basis-0 flex-col justify-start items-start gap-10 inline-flex min-w-[32%]">
                  <div className="flex-col justify-start items-start gap-2 flex flex-wrap">
                    <h1 className=" text-neutral-900 m-0 text-5xl font-black w-max max-xl:w-full leading-[72px] tracking-[0.96px] flex flex-wrap">
                      Our Values
                    </h1>
                    <p className=" text-neutral-600 text-lg font-medium  leading-[27px] tracking-[0.36px] w-auto min-">
                      We are guided by our values and principles. If our values
                      drives you, then we should be together
                    </p>
                  </div>
                </div>
              </div>
              <div className="container !mt-[70px] hidden max-sm:block">
                <h1 className="text-center text-neutral-900 text-4xl  max-sm:text-[28px] leading-[56px] max-sm:!leading-[42px] tracking-[0.96px] max-sm:tracking-[0.56px] font-black">
                  Our Values
                </h1>
                <p className="text-center text-neutral-700 text-lg font-medium !mb-[30px]">
                  We are guided by our values and principles. If our values
                  drives you, then we should be together
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="px-4 py-6 bg-white rounded-lg border-2 border-neutral-900 flex-col justify-center items-center gap-2 inline-flex">
                    <div className=" flex-col justify-start items-center gap-4 flex">
                      <div className="p-2.5 bg-amber-300 rounded-[40px] shadow border border-neutral-900 justify-start items-start gap-2.5 inline-flex">
                        <Image
                          alt="Happy"
                          loading="lazy"
                          width={32}
                          height={32}
                          decoding="async"
                          data-nimg={1}
                          src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-deliver-exceptional-results-that-wow-our-clients.svg"
                          style={{ color: "transparent" }}
                        />
                      </div>
                      <p className=" text-center text-neutral-900 text-base font-bold  leading-normal tracking-tight">
                        Deliver Exceptional Results That Our Clients
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-lg border-2 border-neutral-900 flex-col justify-center items-center gap-2 inline-flex">
                    <div className=" flex-col justify-start items-center gap-4 flex">
                      <div className="p-2.5 bg-amber-300 rounded-[40px] shadow border border-neutral-900 justify-start items-start gap-2.5 inline-flex">
                        <Image
                          alt="Book"
                          loading="lazy"
                          width={32}
                          height={32}
                          decoding="async"
                          data-nimg={1}
                          src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-embrace-growth-and-continuous-learning.svg"
                          style={{ color: "transparent" }}
                        />
                      </div>
                      <p className=" text-center text-neutral-900 text-base font-bold  leading-normal tracking-tight">
                        Embrace Growth &amp; Continuous Learning
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-lg border-2 border-neutral-900 flex-col justify-center items-center gap-2 inline-flex">
                    <div className=" flex-col justify-start items-center gap-4 flex">
                      <div className="p-2.5 bg-amber-300 rounded-[40px] shadow border border-neutral-900 justify-start items-start gap-2.5 inline-flex">
                        <Image
                          alt="Users"
                          loading="lazy"
                          width={32}
                          height={32}
                          decoding="async"
                          data-nimg={1}
                          src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-collaborate-closely-as-a-team-with-our-clients.svg"
                          style={{ color: "transparent" }}
                        />
                      </div>
                      <p className=" text-center text-neutral-900 text-base font-bold  leading-normal tracking-tight">
                        Collaborate Closely as a Team with Our Clients
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-lg border-2 border-neutral-900 flex-col justify-center items-center gap-2 inline-flex">
                    <div className=" flex-col justify-start items-center gap-4 flex">
                      <div className="p-2.5 bg-amber-300 rounded-[40px] shadow border border-neutral-900 justify-start items-start gap-2.5 inline-flex">
                        <Image
                          alt="Multipal User"
                          loading="lazy"
                          width={32}
                          height={32}
                          decoding="async"
                          data-nimg={1}
                          src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-stand-out-from-the-crowd-with-our-unique-approach-to-problem-solving.svg"
                          style={{ color: "transparent" }}
                        />
                      </div>
                      <p className=" text-center text-neutral-900 text-base font-bold  leading-normal tracking-tight">
                        Stand Out from the Crowd With Our Unique Approach to
                        Problem-Solving
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-lg border-2 border-neutral-900 flex-col justify-center items-center gap-2 inline-flex">
                    <div className=" flex-col justify-start items-center gap-4 flex">
                      <div className="p-2.5 bg-amber-300 rounded-[40px] shadow border border-neutral-900 justify-start items-start gap-2.5 inline-flex">
                        <Image
                          alt="User"
                          loading="lazy"
                          width={32}
                          height={32}
                          decoding="async"
                          data-nimg={1}
                          src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-take-ownership-and-be-accountable-for-our-actions.svg"
                          style={{ color: "transparent" }}
                        />
                      </div>
                      <p className=" text-center text-neutral-900 text-base font-bold  leading-normal tracking-tight">
                        Take Ownership &amp; Be Accountable for Our Actions
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-6 bg-white rounded-lg border-2 border-neutral-900 flex-col justify-center items-center gap-2 inline-flex">
                    <div className=" flex-col justify-start items-center gap-4 flex">
                      <div className="p-2.5 bg-amber-300 rounded-[40px] shadow border border-neutral-900 justify-start items-start gap-2.5 inline-flex">
                        <Image
                          alt="Refresh"
                          loading="lazy"
                          width={32}
                          height={32}
                          decoding="async"
                          data-nimg={1}
                          src="https://assets.solguruz.com/solguruz-website-image/about-page-images/solguruz-refuse-to-settle-for-mediocrity-always-striving-for-excellence.svg"
                          style={{ color: "transparent" }}
                        />
                      </div>
                      <p className=" text-center text-neutral-900 text-base font-bold  leading-normal tracking-tight">
                        Refuse to Settle for Mediocrity, Always Striving for
                        Excellence
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepSection;
