import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// Identify environment from Render's deployed branch or explicit APP_ENV
const isProduction =
  process.env.APP_ENV === "production" ||
  process.env.RENDER_GIT_BRANCH === "main";

// Allow cross-origin requests only from the configured frontend URL (strip trailing slash if any)
const FRONTEND_URL = (
  process.env.FRONTEND_URL || "http://localhost:3000"
).replace(/\/$/, "");

app.use(
  cors({
    origin: (origin, callback) => {
      // Permit direct requests with no Origin header (browser address bar, curl, health checks)
      const isAllowed = !origin || origin === FRONTEND_URL;
      callback(isAllowed ? null : new Error("Not allowed by CORS"), isAllowed);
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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
