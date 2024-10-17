// models/FormResponse.js
import mongoose from "mongoose";

const formSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  companyName: String,
  message: String,
  inquiryType: String,
  preferredContactMethod: String,
  budgetRange: String,
  timeline: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.FormResponse ||
  mongoose.model("FormResponse", formSchema);
