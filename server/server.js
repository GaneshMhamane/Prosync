require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const app = require("./app");
const socketAuth = require("./middleware/socketAuth");

// ================= DATABASE =================

connectDB();

// ================= BULLMQ =================

// Start Workers
require("./workers");

// Start Queue Event Listeners
require("./utils/queueEvents");

// ================= HTTP SERVER =================

const server = http.createServer(app);

// ================= SOCKET.IO =================

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // match your frontend origin (avoid "*" with credentials: true)
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  },
});

io.use(socketAuth);

const { setIO } = require("./socketManager");

setIO(io);

app.set("io", io);

io.on("connection", (socket) => {
  console.log("✅ Socket Connected:", socket.id);

  socket.on("join-user", (userId) => {
    socket.join(`user:${userId}`);
    console.log(`Joined user:${userId}`);
  });

  socket.on("join-workspace", (workspaceId) => {
    socket.join(`workspace:${workspaceId}`);
  });

  socket.on("join-project", (projectId) => {
    socket.join(`project:${projectId}`);
  });

  socket.on("disconnect", () => {
    console.log("❌ Socket Disconnected:", socket.id);
  });
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
