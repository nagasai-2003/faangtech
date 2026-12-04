// npm run publish — sends admin edits (content/ and uploaded media) to GitHub, and Netlify updates the live site.
// Works in a plain clone of github.com/nagasai-2003/faangtech and inside the CODES folder.
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const git = (args, opts = {}) => execFileSync("git", args, { cwd: web, encoding: "utf8", stdio: opts.show ? "inherit" : "pipe" });
const top = git(["rev-parse", "--show-toplevel"]).trim();
const inCodes = path.resolve(top) !== web;
const paths = ["content", "public/media/uploads"];

git(["add", "--", ...paths]);
const staged = git(["diff", "--cached", "--name-only", "--", ...paths]).trim();
if (staged) {
  console.log("Saving these admin edits:\n" + staged.split("\n").map((f) => "  " + f).join("\n"));
  git(["commit", "-q", "-m", "Update content from the admin panel", "--", ...paths]);
} else {
  console.log("No new admin edits to save.");
}

try {
  if (inCodes) {
    execFileSync("sh", [path.join(web, "scripts/push-site.sh")], { stdio: "inherit" });
  } else {
    git(["pull", "--rebase", "-q", "origin", "main"], { show: true });
    git(["push", "origin", "HEAD:main"], { show: true });
    console.log("Pushed. Netlify updates the live site in about 2 minutes.");
  }
} catch {
  console.error("\nCould not send to GitHub. Your edits are saved on this computer; ask for help before trying again.");
  process.exit(1);
}
