import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { connectToDatabase } from "../db/connection";
import {
  User,
  UserRegistration,
  UserLogin,
  validateEmail,
  validatePassword,
  sanitizeUserProfile,
} from "../models/User";

const JWT_SECRET: Secret =
  process.env.JWT_SECRET || "wise-parrot-jwt-secret-key-2024";
const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || "7d";

// Register new user
export async function registerUser(req: Request, res: Response) {
  try {
    const { name, email, password, company, industry, role }: UserRegistration =
      req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return res.status(400).json({
        success: false,
        message: passwordValidation.message,
      });
    }

    // Connect to database
    const db = await connectToDatabase();
    const usersCollection = db.collection<User>("users");

    // Check if user already exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User with this email already exists",
      });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser: User = {
      email,
      name,
      password: hashedPassword,
      role: role || "user",
      industry,
      company,
      createdAt: new Date(),
      isEmailVerified: false,
    };

    const result = await usersCollection.insertOne(newUser);
    newUser._id = result.insertedId;

    // Generate JWT token
    const token = jwt.sign(
      { userId: newUser._id.toString(), email: newUser.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN } as SignOptions as SignOptions,
    );

    // Return user profile and token
    const userProfile = sanitizeUserProfile(newUser);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: userProfile,
      token,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during registration",
    });
  }
}

// Login user
export async function loginUser(req: Request, res: Response) {
  try {
    const { email, password }: UserLogin = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Connect to database
    const db = await connectToDatabase();
    const usersCollection = db.collection<User>("users");

    // Find user by email
    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Update last login
    await usersCollection.updateOne(
      { _id: user._id },
      { $set: { lastLogin: new Date() } },
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id!.toString(), email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN } as SignOptions,
    );

    // Return user profile and token
    const userProfile = sanitizeUserProfile(user);
    res.json({
      success: true,
      message: "Login successful",
      user: userProfile,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during login",
    });
  }
}

// Get user profile
export async function getUserProfile(req: Request, res: Response) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access token required",
      });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
    };

    // Connect to database
    const db = await connectToDatabase();
    const usersCollection = db.collection<User>("users");

    // Find user
    const user = await usersCollection.findOne({
      _id: new (require("mongodb").ObjectId)(decoded.userId),
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Return user profile
    const userProfile = sanitizeUserProfile(user);
    res.json({
      success: true,
      user: userProfile,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}

// Social authentication (Google/Microsoft) - Mock implementation
export async function socialAuth(req: Request, res: Response) {
  try {
    const { provider, email, name, profilePicture } = req.body;

    if (!provider || !email || !name) {
      return res.status(400).json({
        success: false,
        message: "Provider, email, and name are required",
      });
    }

    // Connect to database
    const db = await connectToDatabase();
    const usersCollection = db.collection<User>("users");

    // Check if user exists
    let user = await usersCollection.findOne({ email });

    if (user) {
      // Update last login
      await usersCollection.updateOne(
        { _id: user._id },
        { $set: { lastLogin: new Date() } },
      );
    } else {
      // Create new user for social auth
      const newUser: User = {
        email,
        name,
        password: "", // No password for social auth
        role: "user",
        createdAt: new Date(),
        isEmailVerified: true, // Assume verified for social auth
        profilePicture,
      };

      const result = await usersCollection.insertOne(newUser);
      const userWithId = { ...newUser, _id: result.insertedId };
      user = userWithId;
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id!.toString(), email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN } as SignOptions,
    );

    // Return user profile and token
    const userProfile = sanitizeUserProfile(user);
    res.json({
      success: true,
      message: `${provider} authentication successful`,
      user: userProfile,
      token,
    });
  } catch (error) {
    console.error("Social auth error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during social authentication",
    });
  }
}
