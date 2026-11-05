import express from "express";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "node:fs";
import projectsRouter from "./routes/projects.js";
import visitsRouter from "./routes/visits.js";
import analyticsRouter from "./routes/analytics.js";
import authRouter from "./routes/auth.js";

const app = express();
const PORT = Number(process.env.PORT ?? 5054);
const openapi = JSON.parse(
  readFileSync(new URL("./docs/openapi.json", import.meta.url), "utf8"),
);

app.use(express.json());

// Endpoints
app.use("/api/projects", projectsRouter);
app.use("/api/visits", visitsRouter);
app.use("/api/analytics", analyticsRouter);
app.use("/api/auth", authRouter);

app.get("/openapi.json", (req, res) => {
  res.json(openapi);
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Fejlhåndtering
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: "Request body too large" });
  }

  if (error.status === 415) {
    return res.status(415).json({ error: "Unsupported media type" });
  }

  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
