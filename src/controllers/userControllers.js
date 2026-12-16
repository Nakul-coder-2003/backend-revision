import userModel from "../../../revision/src/models/userModel.js";
import bcrypt from "bcrypt";
import generateToken from "../config/token.js";

export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, userName, email, password } = req.body;

    if (!firstName || !lastName || !userName || !email || !password) {
      return res.status(400).json({ message: "Please fill all details!" });
    }

    const existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      return res.status(400).json({ message: "user already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      firstName,
      lastName,
      userName,
      email,
      password: hashPassword,
    });

    let token;
    try {
      token = generateToken(newUser._id);
    } catch (error) {
      console.log(error);
    }

    res
      .cookie("token", token)
      .status(200)
      .json({ message: "user create successfully!" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "internal server error, error:error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "please send email or password!" });
    }

    const existUser = await userModel.findOne({ email }).select("+password");
    if (!existUser) {
      return res
        .status(400)
        .json({ message: "user does not exist! please create account first!" });
    }

    const matchPass = await bcrypt.compare(password, existUser.password);
    if (!matchPass) {
      return res.status(400).json({ message: "invalid credentail!" });
    }

    let token;
    try {
        token = generateToken(existUser._id)
    } catch (error) {
        console.log(error)
    }

    res.cookie("token",token).status(200).json({message:'user login successfully!'})

  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "internal server error, error:error" });
  }
};

export const logoutUser = async(req,res)=>{
    try {
        res.clearCookie("token");
        res.status(200).json({message:"user logout successfully!"})
    } catch (error) {
        return res.status(500).json({ message: "internal serval error",error:error });
    }
}
