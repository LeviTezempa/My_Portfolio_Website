import mongoose from 'mongoose';

const EducationSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  school: { type: String, trim: true, required: true },
  program: { type: String, trim: true },
  firstname: { type: String, trim: true },
  lastname: { type: String, trim: true },
  email: { type: String, trim: true },
  completion: { type: Date },
  years: { type: String, trim: true },
  location: { type: String, trim: true },
  description: { type: String },
  order: { type: Number, default: 100 }
});

export default mongoose.model('Education', EducationSchema);