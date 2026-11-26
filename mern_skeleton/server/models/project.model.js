import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  name: { type: String, trim: true, required: true },
  firstname: { type: String, trim: true },
  lastname: { type: String, trim: true },
  email: { type: String, trim: true },
  completion: { type: Date },
  description: { type: String },
  role: { type: String },
  outcome: { type: String },
  image: { type: String }
});

export default mongoose.model('Project', ProjectSchema);