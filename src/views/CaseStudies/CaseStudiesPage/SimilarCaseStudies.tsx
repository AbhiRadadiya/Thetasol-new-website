import MoreCaseStudies from "@/components/common/MoreCaseStudies";
import { CaseStudy } from "@/types/CaseStudies.type";
import React from "react";

interface SimilarCaseStudiesProps {
  caseStudy: CaseStudy;
}

const SimilarCaseStudies: React.FC<SimilarCaseStudiesProps> = ({
  caseStudy,
}) => {
  return (
    <>
      {caseStudy?.similarCaseStudies?.length > 0 && (
        <MoreCaseStudies
          similarCaseStudies={caseStudy?.similarCaseStudies}
          title="More Case Studies"
        />
      )}
    </>
  );
};

export default SimilarCaseStudies;
