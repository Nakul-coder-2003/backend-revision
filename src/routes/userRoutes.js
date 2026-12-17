import { Router } from "express"
import { loginUser, logoutUser, registerUser } from "../controllers/userControllers.js";

const userRouter = Router();

userRouter.post("/signup", registerUser)
userRouter.post("/login",loginUser)
userRouter.post("/logout", logoutUser)

export default userRouter;