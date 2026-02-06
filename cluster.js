const cluster = require("cluster");
const os = require("os");

const CPU_COUNT = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`🟢 Master PID: ${process.pid}`);
  console.log(`🧠 CPU cores: ${CPU_COUNT}`);

  for (let i = 0; i < CPU_COUNT; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`🔴 Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });

} else {
  require("./app"); // worker only
}
