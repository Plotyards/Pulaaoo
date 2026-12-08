import cluster from 'cluster';
import os from 'os';

const numWorkers = Math.max(1, Number(process.env.WEB_CONCURRENCY) || os.cpus().length);

if (cluster.isPrimary) {
  console.log(`🚀 PULAAOO Production Cluster Primary (PID ${process.pid}) starting ${numWorkers} workers...`);
  for (let i = 0; i < numWorkers; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker, code, signal) => {
    console.warn(`⚠️ Worker ${worker.process.pid} exited (${signal || code}). Spawning replacement...`);
    cluster.fork();
  });
} else {
  await import('./server.js');
}
