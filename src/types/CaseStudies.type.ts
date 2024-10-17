import { CaseStudiesSolutionSectionType } from "./enums";

export interface BgColor {
  primary: string;
  secondary: string;
  hoverPrimary?: string;
}

export interface CaseStudy {
  caseStudyId: number;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  metaImage: string;
  metaKeywords: string;
  schemaName: string;
  configVariable: string;
  gradientColor: string;
  schemaThumbnailImage: string;
  heroSection: HeroSection;
  sideSection: SideSection[];
  projectSummary: string;
  tabSectionSteps: TabSectionStep[];
  featuresSection: FeaturesSectionInfoSchema;
  features: Feature[];
  solutions: Solution[];
  techStackSection: TechStack[];
  conclusion: Conclusion;
  callToAction: CallToAction;
  faqSection: FAQ[];
  similarCaseStudies: SimilarCaseStudy[];
}

interface HeroSection {
  title: string;
  description: string;
  cta?: string;
}

interface SideSection {
  title: string;
  value: string;
}

interface TabSectionStep {
  stepTitle: string;
  stepValue: StepValue[];
}

interface StepValue {
  title: string;
  description: string;
}

interface FeaturesSectionInfoSchema {
  title: string,
  description: string,
};

interface Feature {
  id: number;
  label: string;
  content: FeatureContent[];
}

interface FeatureContent {
  title: string;
  description: string;
}

export interface Solution {
  title: string;
  description: string;
  images: string[]; // Array of image URLs or paths
  sectionType: CaseStudiesSolutionSectionType; // Enum or string based on your definition
}

interface TechStack {
  title: string;
  technologies: string[];
}

export interface Conclusion {
  summary: string;
  clientFeedback: ClientFeedback;
}

interface ClientFeedback {
  feedbackDescription: string;
  clientName: string;
  designation: string;
}

interface CallToAction {
  title: string;
  description: string;
  buttonText: string;
}

interface FAQ {
  question: string;
  answer: string;
}

export interface SimilarCaseStudy {
  shortName: string;
  shortDescription: string;
  id: number;
  slug: string;
  displayImage: string;
}
