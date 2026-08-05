const os = require("os");
const mongoose = require("mongoose");

const getHealth = async (req, res, next) => {
  try {
    const health = {
      success: true,
      message: "Application is healthy",

      timestamp: new Date().toISOString(),

      uptime: `${Math.floor(process.uptime())} seconds`,

      server: {
        nodeVersion: process.version,
        platform: process.platform,
        architecture: process.arch,
        hostname: os.hostname(),
        cpuCores: os.cpus().length,
        totalMemory: `${(os.totalmem() / 1024 / 1024).toFixed(2)} MB`,
        freeMemory: `${(os.freemem() / 1024 / 1024).toFixed(2)} MB`,
      },

      database: {
        status:
          mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected",

        database: mongoose.connection.name,
      },

      environment: process.env.NODE_ENV || "development",
    };

    return res.status(200).json(health);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHealth,
};