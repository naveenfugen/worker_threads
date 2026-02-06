const { parentPort } = require("worker_threads");
const tasks = require("./tasks");

parentPort.on("message", ({ taskId, taskName, payload }) => {
  try {
    if (!tasks[taskName]) {
      throw new Error(`Unknown task: ${taskName}`);
    }

    const result = tasks[taskName](...payload);

    parentPort.postMessage({ taskId, result });
  } catch (err) {
    parentPort.postMessage({
      taskId,
      error: err.message
    });
  }
});
