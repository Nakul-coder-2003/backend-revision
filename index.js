import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import userRouter from "./src/routes/userRoutes.js";
import connectDB from "./src/config/db.js";
import taskRouter from "./src/routes/task.route.js";

//configration
dotenv.config();
const app = express();
const port = 8000;


//middleware
app.use(express.json());
app.use(cookieParser());

//api
app.use("/api/v1/user",userRouter);
app.use("/api/v1/task",taskRouter)

const startServer = async () => {
  try {
    await connectDB();

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();