import express from "express";
import cors from "cors";
import { usersRouter } from "./routes/user.routes.js";
import { UserRepository } from "./repositories/user.repository.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Identify environment from Render's deployed branch or explicit APP_ENV
const isProduction =
  process.env.APP_ENV === "production" ||
  process.env.RENDER_GIT_BRANCH === "main";

// Allow cross-origin requests from FRONTEND_URL (strip trailing slash if any)
const FRONTEND_URL = (
  process.env.FRONTEND_URL || "http://localhost:3000"
).replace(/\/$/, "");

// In development, also allow Vercel preview deployments like https://pectop-*.vercel.app
const DEV_VERCEL_ORIGIN_PATTERN = /^https:\/\/pectop-[a-z0-9-]+\.vercel\.app$/;

const isAllowedOrigin = (origin?: string): boolean => {
  // Permit direct requests with no Origin header (browser address bar, curl, health checks)
  if (!origin) return true;
  if (origin === FRONTEND_URL) return true;
  return !isProduction && DEV_VERCEL_ORIGIN_PATTERN.test(origin);
};

app.use(
  cors({
    origin: (origin, callback) => {
      const allowed = isAllowedOrigin(origin);
      callback(allowed ? null : new Error("Not allowed by CORS"), allowed);
    },
  })
);

const SERVER_LABEL = isProduction ? "Production Server" : "Dev Server";

app.get("/", (_req, res) => {
  res.status(200).json({ message: `Hello from Pectop ${SERVER_LABEL}` });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/users", usersRouter);

// v0 alpha: beginner-friendly example — processes the request directly without Service/DTO layers
app.get("/v0-alpha/users", async (_req, res) => {
  try {
    const users = await UserRepository.findAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : "Failed to fetch users" });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
