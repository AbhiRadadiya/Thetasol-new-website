"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CommonButton from "../common/CommonButton";
import { usePathname } from "next/navigation";
import { HEADER } from "../../utils";
import Link from "next/link";
import RightArrowIcon from "../../../public/static/images/right-arrow.svg";
import { CDN_URL } from "../../config";

const Header = () => {
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean | number | null>(
    true
  );
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  // State to control the mobile menu visibility
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Function to handle clicks outside the menu
  const handleClickOutside = (event: any) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsMobileMenuOpen(false); // Close menu if click is outside
    }
  };

  useEffect(() => {
    // Attach event listener for clicks on the whole document
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const menuDropdownLines = [
    {
      id: 1,
      defaultTop: "top-1",
      activeTop: "top-3",
      activeRotation: "rotate-45",
    },
    {
      id: 2,
      defaultTop: "top-2.5",
      activeTop: "top-2.5",
      activeRotation: "opacity-0",
    },
    {
      id: 3,
      defaultTop: "top-4",
      activeTop: "top-3",
      activeRotation: "-rotate-45",
    },
  ];

  return (
    <div className="pb-[87px]" ref={menuRef}>
      <header
        className={`transition-all duration-500 ease-in-out fixed z-[1000] shadow-[0px_4px_15px_0px_#0000000F] top-0 inset-x-0 bg-[#FAF8F2]`}
        style={{
          boxShadow: "4px 1px 0 4px #333A42",
          transition: "top 0.3s ease-in-out",
        }}
      >
        <div className="lg:container flex justify-between items-center py-4 max-sm:px-4 px-8">
          <Link href={"/"}>
            <Image
              src={`${CDN_URL}/thetasol-website-image/thetasol-logo.webp`}
              alt="Logo"
              height={44}
              width={170}
              loading="lazy"
            />
          </Link>
          <div className="hidden lg:!flex">
            <nav className="flex space-x-8">
              {HEADER.map((item, i) => {
                const isActive =
                  pathname === item.path ||
                  pathname.startsWith(item.path + "/") ||
                  (item.name === "Services" && pathname.includes("service"));
                return (
                  <div
                    key={i}
                    className="relative"
                    onMouseEnter={() => item.dropdown && setIsDropdownOpen(i)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <Link
                      key={i}
                      href={item.path || "#"}
                      className={`hover:text-sky transition-all focus-visible:outline-none group relative text-[20px] font-[400] ${
                        isActive
                          ? "text-sky border-sky font-medium underline underline-offset-8"
                          : "text-secondary"
                      }`}
                      onClick={() => item.dropdown && setIsDropdownOpen(i)}
                    >
                      <HoverMenuItem isActive={isActive} />
                      <div className="flex gap-2">
                        {item.name}
                        {item.dropdown && (
                          <Image
                            src={RightArrowIcon}
                            alt="right-arrow"
                            loading="lazy"
                            width={14}
                            height={14}
                            className="rotate-[135deg]"
                          />
                        )}
                      </div>
                    </Link>
                    {item.dropdown && isDropdownOpen === i && (
                      <div
                        className="absolute right-[50%] translate-x-2/4 w-max rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10"
                        onMouseLeave={() => setIsDropdownOpen(false)}
                      >
                        <div className="p-6">
                          {item.dropdown.map((subItem, j) => (
                            <Link
                              key={j}
                              href={`/${subItem.path}`}
                              className={`block w-fit px-1 pt-3 pb-0 text-secondary hover:animate-slideIn group relative hover:text-sky flex gap-2 ${
                                pathname.includes(subItem.path)
                                  ? "text-sky"
                                  : "text-secondary"
                              }`}
                              onClick={() => setIsDropdownOpen(null)}
                            >
                              {subItem.name}
                              <HoverMenuItem isActive={isActive} />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
          <div className="hidden lg:!block">
            <CommonButton title="Book a Call" />
          </div>
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-secondary focus:outline-none"
              role="button"
              aria-label="toggle-button"
              id="toggle-button"
            >
              <div className="w-6 h-6 relative">
                {menuDropdownLines.map((line) => (
                  <span
                    key={line.id}
                    className={`block absolute h-0.5 w-full bg-current transition-transform duration-300 ease-in-out ${
                      isMobileMenuOpen
                        ? `${line.activeRotation} ${line.activeTop}`
                        : `${line.defaultTop}`
                    }`}
                  />
                ))}
              </div>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF8F2] shadow-lg">
            <nav className="flex flex-col space-y-4 p-4">
              {HEADER.map((item, i) => {
                const isActive =
                  pathname === item.path ||
                  pathname.startsWith(item.path + "/") ||
                  (item.name === "Services" && pathname.includes("service"));
                return (
                  <div key={i}>
                    <Link
                      href={item.path || "#"}
                      className={`hover:text-sky w-fit transition-all duration-500 text-[16px] group relative font-[400] flex gap-1 ${
                        isActive ? "text-sky" : "text-secondary"
                      }`}
                      onClick={() => {
                        if (item.dropdown) {
                          setIsMobileDropdownOpen(!isMobileDropdownOpen);
                        } else {
                          setIsMobileMenuOpen(false);
                        }
                      }}
                    >
                      {item.name}
                      <HoverMenuItem isActive={isActive} />
                      {item.dropdown && (
                        <Image
                          src={RightArrowIcon}
                          alt="right-arrow"
                          loading="lazy"
                          width={14}
                          height={14}
                          className="rotate-[135deg]"
                        />
                      )}
                    </Link>
                    {item.dropdown && isMobileDropdownOpen && (
                      <div className="mt-2 pl-4">
                        {item.dropdown.map((subItem, j) => (
                          <Link
                            key={j}
                            href={`/${subItem.path}`}
                            className={`block hover:text-sky transition-all duration-300 group relative pb-0 w-fit pt-3 ${
                              pathname.includes(subItem.path)
                                ? "text-sky"
                                : "text-secondary"
                            } `}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subItem.name}
                            <HoverMenuItem isActive={isActive} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <CommonButton title="Book a Call" color="white" />
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};

const HoverMenuItem = ({ isActive }: { isActive: boolean }) => {
  return (
    <>
      {!isActive && (
        <span
          className={`absolute -bottom-1 left-0 w-0 transition-all h-0.5 duration-500 bg-sky group-hover:w-full`}
        ></span>
      )}
    </>
  );
};

export default Header;
