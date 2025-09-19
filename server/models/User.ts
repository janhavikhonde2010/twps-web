import { ObjectId } from "mongodb";

export interface User {
  _id?: ObjectId;
  email: string;
  name: string;
  password: string; // hashed password
  role: string;
  industry?: string;
  company?: string;
  createdAt: Date;
  lastLogin?: Date;
  isEmailVerified?: boolean;
  profilePicture?: string;
}

export interface UserRegistration {
  name: string;
  email: string;
  password: string;
  company?: string;
  industry?: string;
  role?: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface UserProfile {
  _id: string;
  email: string;
  name: string;
  role: string;
  industry?: string;
  company?: string;
  createdAt: Date;
  lastLogin?: Date;
  isEmailVerified?: boolean;
  profilePicture?: string;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): {
  valid: boolean;
  message?: string;
} {
  if (password.length < 6) {
    return {
      valid: false,
      message: "Password must be at least 6 characters long",
    };
  }
  return { valid: true };
}

export function sanitizeUserProfile(user: User): UserProfile {
  return {
    _id: user._id!.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
    industry: user.industry,
    company: user.company,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin,
    isEmailVerified: user.isEmailVerified,
    profilePicture: user.profilePicture,
  };
}
