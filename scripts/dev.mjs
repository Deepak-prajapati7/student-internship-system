import { spawn } from "node:child_process";

const procs = [
  spawn("npm", ["--prefix", "backend", "run", "dev"], { stdio: "inherit" }),
  spawn("npm", ["--prefix", "frontend", "run", "dev"], { stdio: "inherit" }),
];

function shutdown() {
  for (const p of procs) {
    p.kill("SIGINT");
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
