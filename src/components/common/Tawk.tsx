"use client";
import React, { useRef, useEffect } from "react";
import TawkMessengerReact from "@tawk.to/tawk-messenger-react";
import { TAWK_PROPERTY_ID, TAWK_WIDGET_ID } from "@/config";
import { hotjar } from "react-hotjar";

// Define the types for TawkMessengerReact component refs
type TawkMessengerRefType = {
  minimize: () => void;
};

const Tawk: React.FC = () => {

  // Loading Hotjar
  useEffect(() => {
    hotjar.initialize({ id: 3859905, sv: 6 });
  }, []);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const tawkMessengerRef = useRef<TawkMessengerRefType | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const modalNode = modalRef.current;
      if (!modalNode) return;

      const modalRect = modalNode.getBoundingClientRect();

      if (
        event.clientX < modalRect.left ||
        event.clientX > modalRect.right ||
        event.clientY < modalRect.top ||
        event.clientY > modalRect.bottom
      ) {
        tawkMessengerRef.current?.minimize();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={modalRef}>
      <TawkMessengerReact
        propertyId={TAWK_PROPERTY_ID}
        widgetId={TAWK_WIDGET_ID}
        ref={tawkMessengerRef}
      />
    </div>
  );
};

export default Tawk;
