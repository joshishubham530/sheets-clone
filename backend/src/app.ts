import "dotenv/config";
import express, { Application } from "express";
import cors from "cors";
import Database from "@/config/db.config";
import Router from "@/config/router.config"
import { logger } from "@/shared/logger.shared";
import cookieParser from "cookie-parser";
import morgan from "morgan";

class ExpressApp {
  public app: Application;

  constructor() {
    this.app = express();
    this.app.use(cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);

        // Allow localhost and local network IPs
        if (
          origin.startsWith("http://localhost") ||
          origin.startsWith("http://127.0.0.1") ||
          origin.startsWith("http://192.168")
        ) {
          return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
      },
      credentials: true
    }));
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cookieParser());
    this.app.use(morgan("dev"));
  }

  public async initialize() {
    try {
      // 1. Connect to database
      Database.connect();
      logger.info("✅ Database connected");

      // 2. Setup routes
      Router.setupRoutes(this.app);



      logger.info("Express app initialized successfully");
    } catch (error) {
      logger.error("Failed to initialize app:", error);
      process.exit(1);
    }
  }
}

// Export an async factory function
export default async function createApp() {
  const appInstance = new ExpressApp();
  await appInstance.initialize();
  return appInstance;
}