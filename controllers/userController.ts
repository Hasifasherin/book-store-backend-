import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

// Generate JWT Token

const generateToken = (id: string, role: string) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });
};

/** REGISTER USER */
export const signUpUser = async (req: Request, res: Response) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      gender,
      dob,
      password,
      confirmPassword
    } = req.body;

    //  Required fields check
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !gender ||
      !dob ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    //  Phone number validation (10 digits)
    if (!/^[0-9]{10}$/.test(phone)) {
      return res
        .status(400)
        .json({ message: "Phone number must be 10 digits" });
    }

    //  Gender validation
    if (!["m", "f"].includes(gender)) {
      return res
        .status(400)
        .json({ message: "Gender must be 'm' or 'f'" });
    }

    //  Password match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    //  Password strength validation
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters and include letters, numbers, and special characters"
      });
    }

    //  Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    //  Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //  Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      phone,
      gender,
      dob,
      password: hashedPassword
    });

    //  Send response
    res.status(201).json({
    _id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    gender: user.gender,
    dob: user.dob,
    role: user.role,
    token: generateToken(user._id.toString(), user.role),
  });
  } catch (error) {
    res.status(500).json({
      message: "User registration failed",
      error
    });
  }
};

//LOGIN USER
 
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    //  Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    //  Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    //  Send token
    res.status(200).json({
      role: user.role,
      token: generateToken(user._id.toString(), user.role)
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error
    });
  }
};
