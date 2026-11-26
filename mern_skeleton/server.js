import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";
mongoose.connection.on("error", (err) => {
  console.error(`Database connection error:`, err.message);
});
app.get("/", (req, res) => {
  res.send("Welcome to My Portfolio Backend");
});
const startServer = async () => {
  try {
    await mongoose.connect(config.mongoUri);
  } catch (err) {
    console.error("Unable to connect to database:", err.message);
    process.exitCode = 1;
    return;
  }

  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
  const server = app.listen(config.port, () => {
    console.info("Server started on port %s.", config.port);
  });
  server.once("error", async (err) => {
    console.error("Unable to start server:", err.message);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
};

startServer();
