import express from "express";
import isAuth from "../middleware/auth.middleware.js"
import { createTask, deleteTask, getMyTasks, updateTask } from "../controllers/task.controller.js";

const taskRouter = express.Router();

taskRouter.post("/create",isAuth,createTask)
taskRouter.get("/my-task", isAuth, getMyTasks)
taskRouter.patch("/update/:id", isAuth, updateTask)
taskRouter.delete("/delete/:id", isAuth, deleteTask)

export default taskRouter;