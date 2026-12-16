import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import userRouter from "./src/routes/userRoutes.js";
import connectDB from "./src/config/db.js";

//configration
dotenv.config();
const app = express();
const port = 8000;


//middleware
app.use(express.json());
app.use(cookieParser());

//api
app.use("/api/user",userRouter);

app.listen(port,()=>{
    connectDB();
    console.log(`server is running on port ${port}`)
})