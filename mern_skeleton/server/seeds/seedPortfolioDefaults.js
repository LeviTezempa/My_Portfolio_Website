import mongoose from "mongoose";
import config from "../../config/config.js";
import Project from "../models/project.model.js";
import Education from "../models/qualification.model.js";
import Service from "../models/service.model.js";

const projects = [
  {
    name: "A Weather App",
    description: "I designed and built a simple React weather dashboard connected to a weather API. The result is a focused interface for searching a location and viewing current conditions.",
    role: "Frontend development and API integration",
    outcome: "A functional weather tool with a clear, responsive layout.",
    image: "/img/project_1.png",
  },
  {
    name: "A News App",
    description: "I built a React news experience that organizes current stories into a browsable home feed with category-focused content.",
    role: "UI development, component design, and data handling",
    outcome: "A polished news interface that makes stories easy to scan.",
    image: "/img/project_2.png",
  },
  {
    name: "A Face Recognition Employee Attendance System",
    description: "I developed a Python and OpenCV attendance concept that uses face recognition to identify employees and record attendance.",
    role: "Python development and computer-vision implementation",
    outcome: "An automated attendance workflow that demonstrates practical AI use.",
    image: "/img/project_2a.png",
  },
];

const education = [
  {
    order: 1,
    school: "Centennial College",
    program: "Software Engineering Technology (Artificial Intelligence)",
    years: "2026 – Present",
    location: "Toronto, Ontario",
    description: "Focused on AI, full‑stack development, and modern software engineering practices.",
  },
  {
    order: 2,
    school: "University of Bamenda",
    program: "Bachelor of Technology in Software Engineering",
    years: "2024 – 2025",
    location: "Bamenda, Cameroon",
    description: "Built strong foundations in programming, algorithms, and software design.",
  },
  {
    order: 3,
    school: "IUGET University",
    program: "Higher National Diploma (HND) in Software Engineering",
    years: "2021 – 2023",
    location: "Douala, Cameroon",
    description: "Developed my foundations in software engineering and programming languages.",
  },
];

const services = [
  {
    title: "Simple Web Applications",
    description: "Small functional apps such as task managers, study tools, and basic CRUD systems.",
  },
  {
    title: "UI/UX Design",
    description: "Simple and intuitive layouts that improve user experience.",
  },
  {
    title: "Full-Stack Development",
    description: "Complete applications from frontend design to backend logic.",
  },
  {
    title: "AI-Assisted Tools",
    description: "Smart utilities powered by basic AI and automation concepts.",
  },
  {
    title: "Data Handling",
    description: "Organized, accurate, and structured data for reliable results.",
  },
  {
    title: "Problem Solving",
    description: "Practical solutions built through strong software engineering principles.",
  },
  {
    title: "Video Editing",
    description: "Clean and simple video edits for short clips, social media content, and personal projects.",
  },
  {
    title: "Poster & Graphic Design",
    description: "Minimal and modern posters or graphics for events, promotions, or personal branding.",
  },
];

async function insertMissing(Model, records, keyFields) {
  let inserted = 0;
  for (const record of records) {
    const key = Object.fromEntries(keyFields.map((field) => [field, record[field]]));
    const existing = await Model.findOne(key).select("_id order").lean();
    if (!existing) {
      await Model.create(record);
      inserted += 1;
    } else if (
      typeof record.order === "number" &&
      (existing.order === undefined || existing.order === null)
    ) {
      await Model.updateOne({ _id: existing._id }, { $set: { order: record.order } });
    }
  }
  return inserted;
}

let connected = false;
try {
  await mongoose.connect(config.mongoUri);
  connected = true;

  const [projectCount, educationCount, serviceCount] = await Promise.all([
    insertMissing(Project, projects, ["name"]),
    insertMissing(Education, education, ["school", "program"]),
    insertMissing(Service, services, ["title"]),
  ]);
  await Education.updateMany(
    { order: { $exists: false } },
    { $set: { order: 100 } },
  );

  console.log(`Inserted defaults: ${projectCount} projects, ${educationCount} education records, ${serviceCount} services.`);
} catch (error) {
  console.error("Could not seed portfolio defaults:", error.message);
  process.exitCode = 1;
} finally {
  if (connected) await mongoose.disconnect();
}
