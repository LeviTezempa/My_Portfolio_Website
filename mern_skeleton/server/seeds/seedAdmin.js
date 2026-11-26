import mongoose from "mongoose";
import config from "../../config/config.js";
import User from "../models/user.model.js";

const email = process.env.ADMIN_EMAIL || "admin@levistech.com";
const password = process.env.ADMIN_PASSWORD;

if (!password) {
  console.error("Set ADMIN_PASSWORD before running the admin seed.");
  process.exit(1);
}

try {
  await mongoose.connect(config.mongoUri);
  let admin = await User.findOne({ email });

  if (admin) {
    admin.name = "Levi";
    admin.role = "admin";
    admin.password = password;
    await admin.save();
  } else {
    admin = new User({
      name: "Levi",
      email,
      password,
      role: "admin",
    });
    await admin.save();
  }

  console.log(`Admin ready: ${email}`);
  await mongoose.disconnect();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
