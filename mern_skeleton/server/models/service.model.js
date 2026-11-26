import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: "Service title is required",
  },
  description: {
    type: String,
    trim: true,
    required: "Service description is required",
  },
});

export default mongoose.model("Service", ServiceSchema);
