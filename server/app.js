require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const roleRoutes = require("./routes/role.routes");
const testRoutes = require("./routes/test.routes");
const teamRoutes = require("./routes/team.routes");
const notificationRoutes = require("./routes/notification.routes");

const app = express();

// ================= CORS (must come first!) =================

const corsOptions = {
  origin: "http://localhost:5173", // your Vite frontend
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"], // Authorization needed for Bearer token
  // credentials: true, // only enable this if you switch to cookie-based auth
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions)); // handle preflight requests explicitly

// ================= SECURITY =================

app.use(helmet());
app.use(compression());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

// ================= GENERAL =================

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ================= HOME =================

app.get("/", (req, res) => {
  res.send("🚀 Project Management API Running...");
});

// ================= ROUTES =================

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/workspaces", require("./routes/workspace.routes"));
app.use("/api/projects", require("./routes/project.routes"));
app.use("/api/tasks", require("./routes/task.routes"));
app.use("/api/comments", require("./routes/comment.routes"));
app.use("/api/activity", require("./routes/activity.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));
app.use("/api/notifications", require("./routes/notification.routes"));
app.use("/api/search", require("./routes/search.routes"));
app.use("/api/subtasks", require("./routes/subtask.routes"));
app.use("/api/labels", require("./routes/label.routes"));
app.use("/api/time", require("./routes/time.routes"));
app.use("/api/reports", require("./routes/report.routes"));
app.use("/api/invitations", require("./routes/invitation.routes"));
app.use("/api/chats", require("./routes/chat.routes"));
app.use("/api/events", require("./routes/event.routes"));
app.use("/api/sprints", require("./routes/sprint.routes"));
app.use("/api/boards", require("./routes/board.routes"));
app.use("/api/wiki", require("./routes/wiki.routes"));
app.use("/api/automations", require("./routes/automation.routes"));
app.use("/api/organizations", require("./routes/organization.routes"));
app.use("/api/ai", require("./routes/ai.routes"));
app.use("/api/audit", require("./routes/audit.routes"));
app.use("/api/health", require("./routes/health.routes"));
app.use("/api/roles", roleRoutes);
app.use("/api/test", testRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/notifications", notificationRoutes);

// ================= SWAGGER =================

app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// ================= ERROR HANDLER =================

const errorHandler = require("./middleware/error.middleware");

app.use(errorHandler);

module.exports = app;
