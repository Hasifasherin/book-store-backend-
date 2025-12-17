import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
/**
 * Generate JWT Token
 */
const generateToken = (id, role) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined");
    }
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: "7d"
    });
};
/**
 * REGISTER USER
 */
export const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, gender, dob, password, confirmPassword } = req.body;
        // 1️⃣ Required fields check
        if (!firstName ||
            !lastName ||
            !email ||
            !phone ||
            !gender ||
            !dob ||
            !password ||
            !confirmPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }
        // 2️⃣ Phone number validation (10 digits)
        if (!/^[0-9]{10}$/.test(phone)) {
            return res
                .status(400)
                .json({ message: "Phone number must be 10 digits" });
        }
        // 3️⃣ Gender validation
        if (!["m", "f"].includes(gender)) {
            return res
                .status(400)
                .json({ message: "Gender must be 'm' or 'f'" });
        }
        // 4️⃣ Password match
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }
        // 5️⃣ Password strength validation
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters and include letters, numbers, and special characters"
            });
        }
        // 6️⃣ Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }
        // 7️⃣ Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // 8️⃣ Create user
        const user = await User.create({
            firstName,
            lastName,
            email,
            phone,
            gender,
            dob,
            password: hashedPassword
        });
        // 9️⃣ Send response
        res.status(201).json({
            _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            token: generateToken(user._id.toString(), user.role)
        });
    }
    catch (error) {
        res.status(500).json({
            message: "User registration failed",
            error
        });
    }
};
/**
 * LOGIN USER
 */
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // 1️⃣ Validate input
        if (!email || !password) {
            return res
                .status(400)
                .json({ message: "Email and password are required" });
        }
        // 2️⃣ Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        // 3️⃣ Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        // 4️⃣ Send token
        res.status(200).json({
            token: generateToken(user._id.toString(), user.role)
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Login failed",
            error
        });
    }
};
//# sourceMappingURL=userController.js.map