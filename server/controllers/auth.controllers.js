import { User } from "../models/User.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/token.js";

export const Signup = async (req, res) => {
  try {
    // getting data from body
    const { name, username, email, phone, password } = req.body;

    // finding user in database
    let user = await User.findOne({ email });

    // if user already exist return
    if (user) {
      return res.status(400).json({ message: "User already exist" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must have at least 6 charactor" });
    }
    if (phone.length < 10) {
      return res.status(400).json({ message: "Invalid Phone number" });
    }

    // Hashing Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // creating user
    user = await User.create({
      name,
      username,
      email,
      phone,
      password: hashedPassword,
    });

    const token = await generateToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "sign up error", error: error.message });
  }
};
