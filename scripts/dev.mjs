// `npm run dev`: starts the website (port 3100) and the local admin helper (port 8081) together.
// The helper lets http://localhost:3100/admin/index.html save straight into content/ with no login.
// Ctrl+C stops both.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import net from "node:net";
import path from "node:path";

// Resolve each package's JS entry point and run it with this Node binary.
// (node_modules/.bin/* are shell scripts / .cmd shims that spawn() can't run directly on Windows.)
const require = createRequire(import.meta.url);
const bin = (pkg) => {
  const pkgJson = require.resolve(`${pkg}/package.json`);
  const b = require(pkgJson).bin;
  return path.join(path.dirname(pkgJson), typeof b === "string" ? b : b[pkg]);
};
const run = (label, script, args, env = {}) => {
  const p = spawn(process.execPath, [script, ...args], { stdio: ["inherit", "pipe", "pipe"], env: { ...process.env, ...env } });
  const tag = (line) => (line ? `[${label}] ${line}` : "");
  for (const s of [p.stdout, p.stderr]) s.on("data", (d) => process.stdout.write(d.toString().split("\n").map(tag).join("\n") + "\n"));
  p.on("exit", (code) => {
    console.log(`[${label}] stopped${code ? ` (code ${code})` : ""}`);
    if (label === "site") stop();
  });
  return p;
};

// Is something already listening on this port (e.g. an admin helper started by hand)?
const busy = (port) =>
  new Promise((res) => {
    const s = net.createServer().once("error", () => res(true)).once("listening", () => s.close(() => res(false)));
    s.listen(port);
  });

const procs = [run("site", bin("next"), ["dev", "-p", "3100"])];
// The admin page looks for its helper on port 8081. Reuse one that is already running.
if (await busy(8081)) console.log("[admin] helper already running on port 8081, using it");
else procs.push(run("admin", bin("decap-server"), [], { PORT: "8081" }));
console.log("\n  Website: http://localhost:3100\n  Admin:   http://localhost:3100/admin/index.html  (no login on this computer)\n");

function stop() {
  for (const p of procs) if (!p.killed) p.kill("SIGTERM");
  process.exit(0);
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
