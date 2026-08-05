require("dotenv").config();

const connectDB = require("./config/db");
const app = require("./app");

// ================= DATABASE =================

connectDB();

// ================= BULLMQ =================

// Start Workers
//require("./workers");

// Start Queue Event Listeners
//require("./utils/queueEvents");

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});