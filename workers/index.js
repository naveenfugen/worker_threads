const { Worker } = require("worker_threads");
const os = require("os");
const path = require("path");

function createWorkerPool({
  size,
  maxQueueSize = 1000,
  taskTimeout = 30_000 // 30 seconds
} = {}) {

  const poolSize = size ?? Math.max(os.cpus().length - 1, 1);

  const workers = [];
  const freeWorkers = [];
  const queue = [];
  let taskId = 0;

  // 📊 Metrics (VERY IMPORTANT IN PROD)
  const metrics = {
    totalTasks: 0,
    completedTasks: 0,
    failedTasks: 0,
    activeWorkers: 0
  };

  function spawnWorker() {
    const worker = new Worker(
      path.join(__dirname, "worker.thread.js")
    );

    worker.currentTask = null;

    worker.on("message", (msg) => {
      const task = worker.currentTask;
      if (!task) return;

      clearTimeout(task.timeout);

      if (msg.error) {
        metrics.failedTasks++;
        task.reject(new Error(msg.error));
      } else {
        metrics.completedTasks++;
        task.resolve(msg.result);
      }

      worker.currentTask = null;
      metrics.activeWorkers--;
      freeWorkers.push(worker);
      runNext();
    });

    worker.on("error", (err) => {
      if (worker.currentTask) {
        metrics.failedTasks++;
        worker.currentTask.reject(err);
      }
    });

    worker.on("exit", (code) => {
      if (code !== 0) {
        console.error("⚠️ Worker crashed. Respawning...");
      }
      workers.splice(workers.indexOf(worker), 1);
      spawnWorker(); // ♻️ self-healing
    });

    workers.push(worker);
    freeWorkers.push(worker);
  }

  function runNext() {
    if (!queue.length || !freeWorkers.length) return;

    const worker = freeWorkers.shift();
    const task = queue.shift();

    metrics.activeWorkers++;
    worker.currentTask = task;

    // ⏱ Timeout protection
    task.timeout = setTimeout(() => {
      metrics.failedTasks++;
      worker.currentTask = null;
      task.reject(new Error("Task timed out"));
      freeWorkers.push(worker);
      runNext();
    }, taskTimeout);

    worker.postMessage({
      taskId: task.taskId,
      taskName: task.taskName,
      payload: task.payload
    });
  }

  function exec(taskName, payload = []) {
    return new Promise((resolve, reject) => {
      // 🚨 Queue limit protection
      if (queue.length >= maxQueueSize) {
        return reject(new Error("Server busy, try again later"));
      }

      metrics.totalTasks++;

      queue.push({
        taskId: ++taskId,
        taskName,
        payload,
        resolve,
        reject,
        timeout: null
      });

      runNext();
    });
  }

  function destroy() {
    console.log("🛑 Destroying worker pool...");
    workers.forEach(w => w.terminate());
  }

  function getMetrics() {
    return {
      ...metrics,
      queueLength: queue.length,
      freeWorkers: freeWorkers.length,
      totalWorkers: workers.length
    };
  }

  // Spawn workers
  for (let i = 0; i < poolSize; i++) {
    spawnWorker();
  }

  return {
    exec,
    destroy,
    getMetrics
  };
}

module.exports = createWorkerPool;
