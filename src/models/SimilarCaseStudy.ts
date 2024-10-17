import mongoose from "mongoose";
const { Schema } = mongoose;

const SimilarCaseStudySchema = new Schema({
  rootCaseStudy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CaseStudy",
    required: true,
  }, // Reference to the root case study
  similarCaseStudies: [
    { type: mongoose.Schema.Types.ObjectId, ref: "CaseStudy" },
  ], // Array of references to similar case studies
});

// Export the model
const SimilarCaseStudy =
  mongoose.models.SimilarCaseStudy ||
  mongoose.model("SimilarCaseStudy", SimilarCaseStudySchema);

export default SimilarCaseStudy;
