"use client";

import React, { useState } from "react";
import CommonButton from "../../components/common/CommonButton";
import {
  GoogleReCaptchaProvider,
  GoogleReCaptcha,
} from "react-google-recaptcha-v3";

const ContactUsForm = () => {
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [refreshReCaptcha, setRefreshReCaptcha] = useState<boolean>(false);

  const handleRecaptcha = (token: string) => {
    setRecaptchaToken(token);
  };

  const initialForm = {
    name: "",
    email: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e: { target: { name: string; value: string } }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setRefreshReCaptcha((r) => !r);

    if (!recaptchaToken) {
      alert("Please complete the CAPTCHA");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, recaptchaToken }),
      });

      const result = await res.json();

      if (res.ok) {
        setFormData(initialForm);
      } else {
        console.error("error submitting form ", res);
      }
    } catch (error) {
      console.error("error submitting form ", error);
    }
  };

  return (
    <div className="border-2 border-dark rounded-lg p-6 md:p-8">
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label
            htmlFor="name"
            className="mb-2 block text-base font-medium text-dark"
          >
            FULL NAME
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            id="name"
            placeholder="Full Name"
            className="w-full rounded-md border-2 border-[#b4b9c0] bg-transparent py-2 md:py-4 px-4 md:px-6 text-base font-medium text-black outline-none focus:border-dark focus:shadow-md"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="email"
            className="mb-2 block text-base font-medium text-dark"
          >
            EMAIL ADDRESS
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            id="email"
            placeholder="example@domain.com"
            className="w-full rounded-md border-2 border-[#b4b9c0] bg-transparent py-2 md:py-4 px-4 md:px-6 text-base font-medium text-black outline-none focus:border-dark focus:shadow-md"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="message"
            className="mb-2 block text-base font-medium text-dark"
          >
            MESSAGE
          </label>
          <textarea
            rows={4}
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            id="message"
            placeholder="Type your message"
            className="w-full rounded-md border-2 border-[#b4b9c0] bg-transparent py-2 md:py-4 px-4 md:px-6 text-base font-medium text-black outline-none focus:border-dark focus:shadow-md"
          ></textarea>
        </div>
        <div className="mb-5">
          <GoogleReCaptchaProvider
            reCaptchaKey={process.env.NEXT_PUBLIC_CAPTCHA_KEY as string}
            // refreshReCaptcha={refreshReCaptcha}
          >
            <GoogleReCaptcha onVerify={handleRecaptcha} />
          </GoogleReCaptchaProvider>
        </div>
        <div>
          <CommonButton
            title="Get Free Consultation"
            color="white"
            type="submit"
            className="w-full"
          />
        </div>
      </form>
    </div>
  );
};

export default ContactUsForm;
