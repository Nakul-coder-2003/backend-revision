import express, { Router } from "express"
import { loginUser, logoutUser, registerUser } from "../controllers/userControllers.js";

const userRouter = express(Router());

userRouter.post("/signup", registerUser)
userRouter.get("/login",loginUser)
userRouter.get("/logout", logoutUser)

export default userRouter;