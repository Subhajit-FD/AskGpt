const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
   const { fullName:{firstName, lastName}, email, password } = req.body;

   if(!firstName || !email || !password){
      return res.status(400).json({
         message:"All fields are required"
      })
   }

   const user = await userModel.findOne({email});

   if(user){
      return res.status(400).json({
         message:"User already exists"
      })
   }

   const hashPassword = await bcrypt.hash(password, 10);

   const newUser = await userModel.create({
      fullName:{firstName, lastName},
      email,
      password:hashPassword
   });

   const token = jwt.sign({id:newUser._id}, process.env.JWT_SECRET, {expiresIn:"1h"});
   res.cookie("token", token);

   return res.status(201).json({
      message:"User registered successfully"
   });
};

const login = async (req, res) => {
   const { email, password } = req.body;

   if(!email || !password){
      return res.status(400).json({
         message:"All fields are required"
      })
   }

   const user = await userModel.findOne({email});

   if(!user){
      return res.status(400).json({
         message:"Invalid email or password"
      })
   }

   const isPasswordMatched = await bcrypt.compare(password, user.password);

   if(!isPasswordMatched){
      return res.status(400).json({
         message:"Invalid credentials"
      })
   }

   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
   res.cookie("token", token);

   return res.status(200).json({
      message:"User logged in successfully"
   });
};


module.exports = {register, login};