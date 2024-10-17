import { CaseStudiesSolutionSectionType } from "@/types/enums";
import mongoose from "mongoose";

const { Schema } = mongoose;

const HeroSectionSchema = new Schema({
  title: String,
  description: String,
  cta: String,
});

const SideSectionSchema = new Schema({
  title: String,
  value: String,
});

const StepValueSchema = new Schema({
  title: String,
  description: String,
});

const TabSectionStepSchema = new Schema({
  stepTitle: String,
  stepValue: [StepValueSchema],
});


const FeaturesSectionInfoSchema = new Schema({
  title: String,
  description: String,
});

const FeatureContentSchema = new Schema({
  title: String,
  description: String,
});

const FeaturesSchema = new Schema({
  id: Number,
  label: String,
  content: [FeatureContentSchema],
});

const SolutionSchema = new Schema({
  title: String,
  description: String,
  images: [String], // Array of image URLs
  sectionType: {
    type: String,
    enum: {
      values: Object.values(CaseStudiesSolutionSectionType),
      message: `Invalid section type. Valid values are ${Object.values(
        CaseStudiesSolutionSectionType
      ).join(", ")}`,
    },
  },
});

const TechStackSchema = new Schema({
  title: String,
  technologies: [String],
});

const ConclusionSchema = new Schema({
  summary: String,
  clientFeedback: {
    feedbackDescription: String,
    clientName: String,
    designation: String,
  },
});

const CallToActionSchema = new Schema({
  title: String,
  description: String,
  buttonText: String,
});



const FaqSchema = new Schema({
  question: String,
  answer: String,
});

const CaseStudySchema = new Schema({
  caseStudyId: { type: Number, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  metaTitle: { type: String, required: true },
  metaDescription: { type: String, required: true },
  metaImage: { type: String, default: "" },
  metaKeywords: { type: String, default: "" },
  shortName: { type: String, required: true },
  shortDescription: { type: String, required: true },
  displayImage: { type: String, required: true },
  schemaName: String,
  configVariable: String,
  gradientColor: String,
  schemaThumbnailImage: { type: String, default: "" },
  heroSection: HeroSectionSchema,
  sideSection: [SideSectionSchema],
  projectSummary: String,
  tabSectionSteps: [TabSectionStepSchema],
  featuresSection: FeaturesSectionInfoSchema,
  features: [FeaturesSchema],
  solutions: [SolutionSchema],
  techStackSection: [TechStackSchema],
  conclusion: ConclusionSchema,
  callToAction: CallToActionSchema,
  faqSection: [FaqSchema],
});

CaseStudySchema.path("slug").index({ unique: true });
// Export the model
const CaseStudy =
  mongoose.models.CaseStudy || mongoose.model("CaseStudy", CaseStudySchema);
export default CaseStudy;
