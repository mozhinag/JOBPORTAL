import mongoose from "mongoose";


const jobSchema = new mongoose.Schema({
  company: { type: String, required: true },
  title: { type: String, required: true },
  location: { type: String },
  description: { type: String },
  type: { type: String },   // e.g. “Full Time”, “Part Time”
  apply: { type: String },  // URL or email or link
  postedAt: { type: Date, default: Date.now }
})

export default mongoose.model('Job', jobSchema);

