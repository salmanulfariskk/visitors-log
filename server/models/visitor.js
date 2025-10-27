import mongoose from "mongoose";

const visitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  reasonOfVisit: { type: String, required: true },
  contactNo: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  image: { type: String },
});

export default mongoose.model("Visitor", visitorSchema);
