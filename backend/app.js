const express = require("express");
const cors = require("cors");
const os = require("os");
const osUtils = require("os-utils");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.json({
    message: "DevOps Backend Running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "running",
    uptime: process.uptime(),
  });
});

app.get("/metrics", (req, res) => {
  osUtils.cpuUsage(function (v) {
    res.json({
      hostname: process.env.EC2_HOSTNAME || os.hostname(),
      platform: os.platform(),

      cpuCores: os.cpus().length,
      cpuUsage: (v * 100).toFixed(2) + "%",

      freeMemory: os.freemem(),
      totalMemory: os.totalmem(),

      uptime: process.uptime()
    });
  });
});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
