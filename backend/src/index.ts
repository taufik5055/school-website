import usersRoutes from "./routes/users.routes.js";
import aboutRoutes from "./routes/about.routes.js";
import homeRoutes from "./routes/home.routes.js";
import academicsRoutes from "./routes/academics.routes.js";
import admissionsRoutes from "./routes/admissions.routes.js";
import mediaRoutes from "./routes/media.routes.js";
import galleryRoutes from "./routes/gallery.routes.js";
import noticesRoutes from "./routes/notices.routes.js";
import inquiriesRoutes from "./routes/inquiries.routes.js";
import settingsRoutes from "./routes/settings.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import eventsRoutes from "./routes/events.routes.js";
import experienceRoutes from "./routes/experience.routes.js";
import sportsRoutes from "./routes/sports.routes.js";
import facilitiesRoutes from "./routes/facilities.routes.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/error.js";
import { env } from "./config/env.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.set("trust proxy", env.TRUST_PROXY);


app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "School Website Backend API",
    version: "1.0.0",
  });
});

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/home", homeRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/academics", academicsRoutes);
app.use("/api/admissions", admissionsRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/notices", noticesRoutes);
app.use("/api/inquiries", inquiriesRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/sports", sportsRoutes);
app.use("/api/facilities", facilitiesRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});