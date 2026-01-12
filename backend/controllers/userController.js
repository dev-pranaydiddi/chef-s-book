import { UserModel } from "../models/userModel.js";
import { RecipeModel } from "../models/recipeModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userRegister = async (req, res) => {
    try {
  const { name, email, password } = req.body;
  console.log(name, email, password)
  if (!name || !email || !password)
    return res.status(401).json({
      message: "something is missing",
      success: false,
    });
    const user = await UserModel.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists", success:false });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = await UserModel.create({
        name,
        email,
        password: hashedPassword
      });
    res.status(201).json({ message: "User created successfully",newUser,success:true });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong",success:false });
    console.log(error);
  }
};

export const getUser = async (req, res) => {
    try {
      const {id} = req.params;
      const user = await UserModel.findById(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.status(200).json({ user });
    } catch (error) {
      console.log(error);
    }
  };

export const userLogin =  async (req, res) => {
    try {
      const { email, password} = req.body;
      if (!email || !password) {
        return res.status(400).json({
          message: "please fill all the credentials",
          success: false,
        });
      }
      let user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(400).json({
          message: "Incorrect email or password",
          success: false,
        });
      }
      const isPassword = await bcrypt.compare(password, user.password);
      if (!isPassword) {
        return res.status(400).json({
          message: "Incorrect email or password",
          success: false,
        });
      }
      const tokenData = {
        userId: user._id,
      };
  
      user = {
        _id: user._id,
        name: user.name,
        email: user.email,
        //   password: user.password,
      };
      const token = await jwt.sign(tokenData, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });
       user = await UserModel.findById(user._id).populate({path:'recipes',populate:{path:'userId'}});
      return res
        .status(201)
        .cookie("token", token, {
          maxAge: 1 * 24 * 60 * 60 * 1000,
          httpOnly: true,
          sameSite: "strict",
        })
        .json({
          message: `Welcome back ${user.name}`,
          user,
          success: true,
        });
    } catch (error) {
      console.log(error);
    }
  };

export const userLogout = async (req, res) => {
    try {
      return res
        .status(200)
        .cookie("token", "", {
          expires: new Date(Date.now()),
          httpOnly: true,
          sameSite: "strict"
        })
        .json({
          message: "User logged out successfully",
        });
    } catch (error) {
      console.log(error);
    }
  };
  export const userUpdate = async(req,res) => {
    try {
      const {name, email, profileImage} = req.body;
      const userId = req.id;
      let user = await UserModel.findById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      if (name) {
        user.name = name;
      }
      if (email) {
        user.email = email;
      }if (profileImage) {
        user.profileImage = profileImage;
      }
      await user.save();
      user = {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
      };
      return res.status(200).json({ 
        message: "User updated successfully",
        user,
        success: true,
       });
    } catch (error) {
      console.log(error);
    }
  }

  