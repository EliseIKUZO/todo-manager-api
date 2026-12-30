import express from "express";
import cors from "cors";
import prisma from "./config/db.js";
import taskRoutes from "./routes/task.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log("PostgreSQL connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

startServer();