import { mkdirSync, openSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const command = process.argv[2];
const root = process.cwd();
const runDir = path.join(root, ".run");
const pidFile = path.join(runDir, "dev-server.pid");
const logFile = path.join(runDir, "dev-server.log");

mkdirSync(runDir, { recursive: true });

function getPid() {
  try {
    return Number.parseInt(readFileSync(pidFile, "utf8").trim(), 10);
  } catch {
    return null;
  }
}

function isRunning(pid) {
  if (!pid) return false;

  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function start() {
  const existingPid = getPid();

  if (existingPid && isRunning(existingPid)) {
    console.log(`Dev server already running with PID ${existingPid}.`);
    console.log(`Log file: ${logFile}`);
    return;
  }

  const out = openSync(logFile, "a");
  const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
  const child = spawn(npmCommand, ["run", "dev"], {
    cwd: root,
    detached: true,
    stdio: ["ignore", out, out],
  });

  child.unref();
  writeFileSync(pidFile, `${child.pid}\n`, "utf8");

  console.log(`Started dev server with PID ${child.pid}.`);
  console.log(`Log file: ${logFile}`);
}

function stop() {
  const pid = getPid();

  if (!pid || !isRunning(pid)) {
    console.log("No running dev server found.");
    rmSync(pidFile, { force: true });
    return;
  }

  process.kill(pid, "SIGTERM");
  rmSync(pidFile, { force: true });
  console.log(`Stopped dev server with PID ${pid}.`);
}

function status() {
  const pid = getPid();

  if (pid && isRunning(pid)) {
    console.log(`Dev server is running with PID ${pid}.`);
    console.log(`Log file: ${logFile}`);
    return;
  }

  console.log("Dev server is not running.");
  rmSync(pidFile, { force: true });
}

if (command === "start") {
  start();
} else if (command === "stop") {
  stop();
} else if (command === "status") {
  status();
} else {
  console.log("Usage: node scripts/dev-server.mjs <start|stop|status>");
  process.exit(1);
}
