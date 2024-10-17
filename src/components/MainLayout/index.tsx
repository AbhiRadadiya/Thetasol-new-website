import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Script from "next/script";
import Tawk from "../common/Tawk";
import { TAWK_PROPERTY_ID } from "@/config";

interface layoutProps {
  children: React.ReactNode;
}

const index: React.FC<layoutProps> = ({ children }) => {
  // useEffect(() => {
  //   const disableContextMenu = (event) => {
  //     event.preventDefault();
  //   };

  //   const disableDevTools = (event) => {
  //     if ((event.ctrlKey && event.shiftKey && (event.key === "I" || event.key === "C" || event.key === "J")) || event.key === "F12") {
  //       event.preventDefault();
  //     }
  //   };

  //   document.addEventListener("contextmenu", disableContextMenu);
  //   document.addEventListener("keydown", disableDevTools);

  //   return () => {
  //     document.removeEventListener("contextmenu", disableContextMenu);
  //     document.removeEventListener("keydown", disableDevTools);
  //   };
  // }, []);
  return (
    <div>
      <Tawk />
      <Header />
      {children}
      <Footer />
      <Script
        strategy="lazyOnload"
        src={`https://embed.tawk.to/${TAWK_PROPERTY_ID}`}
      />
    </div>
  );
};

export default index;
