import express from "express";
import cookieParser from "cookie-parser";

import userRouter from "./routes/userRoutes.js";
import taskRouter from "./routes/task.route.js";

const app = express();

// Global middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/user", userRouter);
app.use("/api/v1/task", taskRouter);

export default app;