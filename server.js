const express = require("express");
const createWorkerPool = require("./workers");

const app = express();
app.use(express.json());

// Create worker pool ONCE
const workerPool = createWorkerPool({ size: 4 });

/**
 * LONG TIME TAKING API
 * Server stays responsive
 */
app.post("/long-task", async (req, res) => {
  try {
    const { seconds } = req.body;

    const result = await workerPool.exec(
      "longRunningCalculation",
      [seconds]
    );

    res.json({
      success: true,
      result
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});
app.get("/health/workers", (req, res) => {
  res.json(workerPool.getMetrics());
});


app.post("/fibonacci", async (req, res) => {
  try {
    const { n } = req.body;

    const result = await workerPool.exec("fibonacci", [n]);

    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.listen(8000, () => {
  console.log("🚀 Server running on port 8000");
});

// Graceful shutdown (PRODUCTION MUST)
process.on("SIGTERM", () => {
  console.log("Shutting down...");
  workerPool.destroy();
  process.exit(0);
});
