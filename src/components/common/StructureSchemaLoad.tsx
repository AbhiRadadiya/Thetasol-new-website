import Script from "next/script";
import React from "react";

interface StructureSchemaLoadProps {
  schemas: {
    [key: string]: any;
  };
}

const StructureSchemaLoad: React.FC<StructureSchemaLoadProps> = ({
  schemas,
}) => {
  return (
    <>
      {Object.keys(schemas).map((key, index) => (
        <Script key={index} type="application/ld+json" id="">
          {JSON.stringify({
            "@context": "https://schema.org/",
            ...(schemas["@graph"]?.length > 0 ? schemas : schemas[key]),
          })}
        </Script>
      ))}
    </>
  );
};

export default StructureSchemaLoad;
