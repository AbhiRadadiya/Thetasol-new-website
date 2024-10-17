import React from "react";

const TermsAndConditions = () => {
  const termsAndConditions = [
    `The Site, and all the content, materials, information, software, products and services provided on the Site, are provided on an “as is”
            and “as available” basis. Theta Solutions expressly disclaims all warranties of any kind, whether express or implied, including, but not limited
            to, the implied warranty of merchantability, fitness for a particular purpose and non-infringement.`,

    `The Content and the projects described or depicted on the Site are subject to change without notice. Copyright may exist on any future materials.
     Unauthorized recording of such materials would be contrary to applicable copyright laws.`,

    `Theta Solutions assumes no responsibility, and shall not be liable for, any damages to, or viruses that may infect, your computer, equipment or other
      property on account of your access to, use of or browsing the Site or your downloading of any materials, data, text, images, video, or audio from the Site.`,

    `Theta Solutions is not responsible for the content of any other site linked to or from the Site. Your linking to any other site/sites is entirely at your own risk.
       While Theta Solutions may provide links on the Site to other sites, the inclusion of such links is only for your convenience and should not be interpreted as 
       an endorsement of the owner/sponsor of the site or the content on the other site/s. Subject to the Non-Excludable Rights (above) Theta Solutions disclaims
         all warranties, express and implied, as to the accuracy, validity, legality or otherwise of any materials or information contained on such sites.`,

    `You are prohibited from posting or transmitting any unlawful, threatening, harassing, defamatory, libelous, obscene, pornographic or profane material 
         or any material that could constitute or encourage conduct that would be considered a criminal offense or give rise to civil liability or otherwise
          violate any law.`,

    `Theta Solutions may at any time revise these Terms and Conditions by updating this post. Since you are bound by these Terms and conditions, 
          please visit this page regularly to learn about the revised Terms and Conditions if any.`,
  ];

  return (
    <div className="text-secondary container mb-[100px] px-6 lg:px-0">
      <div>
        <h1 className="text-3xl font-bold my-6 text-center">
          Terms and Conditions
        </h1>
      </div>
      <p className="text-base">
        Theta Solutions maintains this Site for information about our product
        and services. Please feel free to browse the Site.
      </p>
      <br />
      <p className="text-base">
        Your access and use of the Site is also subject to the following terms
        and conditions and future revisions if any, (“Terms and Conditions”) and
        all applicable laws. By accessing and browsing the Site, you accept the
        Terms and Conditions below.
      </p>
      <br />
      <ul className="list-disc ms-10">
        {termsAndConditions.map((term, index) => (
          <li key={index}>
            <p className="text-base mb-2">{term}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TermsAndConditions;
