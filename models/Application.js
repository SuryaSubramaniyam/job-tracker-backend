import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Applied", "Interview", "Rejected"],
    default: "Applied",
  },
  resume: String,

  // 🔥 NEW FIELDS
  jobLink: String,
  notes: String,
  appliedDate: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);