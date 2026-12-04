import express, { Application } from "express";
import fs from "node:fs";
import path from "node:path";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { env } from "./config/env";
import { connectDB } from "./config/db";
import { generalLimiter, authLimiter } from "./middleware/rateLimitMiddleware";
import { errorHandler, notFound } from "./middleware/errorMiddleware";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import applicationRoutes from "./routes/applicationRoutes";
import nocRoutes from "./routes/nocRoutes";
import progressRoutes from "./routes/progressRoutes";
import auditRoutes from "./routes/auditRoutes";

const app: Application = express();

// Trust proxy (for accurate IP behind load balancers)
app.set("trust proxy", 1);

// Security headers
app.use(helmet());
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      imgSrc: ["'self'", "data:", "blob:"],
      fontSrc: ["'self'", "https:", "data:"],
    },
  })
);

// Serve built frontend SPA static assets before API CORS/rate-limiters
const frontendDist = path.resolve(__dirname, "../../frontend/dist");
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
}

// CORS for API routes (allows configured FRONTEND_URL, localhost in dev, and same-origin requests)
app.use("/api", (req, res, next) => {
  const host = req.get("host");
  const sameOriginHttp = host ? `http://${host}` : "";
  const sameOriginHttps = host ? `https://${host}` : "";

  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        origin === env.FRONTEND_URL ||
        origin === sameOriginHttp ||
        origin === sameOriginHttps ||
        (env.NODE_ENV !== "production" &&
          /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })(req, res, next);
});

// Body parsing with size limits
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

// Rate limiting on API routes
app.use("/api", generalLimiter);

// API Routes
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/noc-requests", nocRoutes);
app.use("/api/progress-logs", progressRoutes);
app.use("/api/audit-logs", auditRoutes);

// Health check
app.get("/health", (_req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() })
);

// SPA fallback for client-side routes
if (fs.existsSync(frontendDist)) {
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}

// 404
app.use(notFound);

// Error handler
app.use(errorHandler);

// Connect DB and start server
const startServer = async () => {
  await connectDB();
  app.listen(env.PORT, () => {
    console.log(`[Server] Running on http://localhost:${env.PORT}`);
  });
};

startServer();

export default app;
