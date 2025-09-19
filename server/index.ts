import express from "express";
import cors from "cors";
import path from "path";
import { handleDemo } from "./routes/demo";
import {
  registerUser,
  loginUser,
  getUserProfile,
  socialAuth,
} from "./routes/auth";
import blogRoutes from "./routes/blog";
import simpleBlogRoutes from "./routes/simpleBlog";
import newsletterRoutes from "./routes/newsletter";
import contactRoutes from "./routes/contact";
import { connectToDatabase } from "./db/connection";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Serve static files from public directory
  app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads')));

  // Initialize database connection
  connectToDatabase().catch(console.error);

  // Health check
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  // Database health check
  app.get("/api/health", async (_req, res) => {
    try {
      const db = await connectToDatabase();
      const result = await db.admin().ping();
      res.json({
        message: "Database connection healthy",
        mongodb: result,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        message: "Database connection failed",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  // Authentication routes
  app.post("/api/auth/register", registerUser);
  app.post("/api/auth/login", loginUser);
  app.get("/api/auth/profile", getUserProfile);
  app.post("/api/auth/social", socialAuth);

  // Blog routes
  app.use("/api/blogs", blogRoutes);

  // Simple blog routes
  app.use("/api/simple-blogs", simpleBlogRoutes);

  // Newsletter routes
  app.use("/api/newsletter", newsletterRoutes);

  // Contact routes
  app.use("/api/contact", contactRoutes);

  // Example API routes
  app.get("/api/demo", handleDemo);

  return app;
}
