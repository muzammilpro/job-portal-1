// import mongoose from "mongoose";

// const JobSchema = new mongoose.Schema({
//   title: String,
//   company: String,
//   location: String,
//   salary: String,
//   description: String,
//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
// }, { timestamps: true });

// export default mongoose.models.Job ||
//   mongoose.model("Job", JobSchema);


import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  salary: { type: String },
  description: { type: String },
});

export default mongoose.models.Job || mongoose.model("Job", JobSchema);
