// Runs a bash script on a target: this machine ("local") or a server over SSH
// ("ssh" - key auth only, BatchMode: never a password prompt). The script goes
// through stdin, so nothing needs a second level of quoting.
import { spawn } from "node:child_process";

/** Single-quotes a value for bash. */
export const q = (value) => `'${String(value).replace(/'/g, `'\\''`)}'`;

/** A heredoc body that cannot close early: refuses a line equal to the delimiter. */
export function heredoc(delimiter, body) {
  if (body.split("\n").some((line) => line.trim() === delimiter)) throw new Error(`the text holds the line "${delimiter}"`);
  return `<<'${delimiter}'\n${body}\n${delimiter}`;
}

export function runScript(target, script, { timeoutMs = 60_000 } = {}) {
  const [cmd, args] =
    target.shell === "ssh"
      ? ["ssh", ["-o", "BatchMode=yes", "-o", `ConnectTimeout=${target.connectTimeoutSec ?? 15}`, target.ssh, "bash -s"]]
      : ["bash", ["-s"]];
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
    }, timeoutMs);
    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));
    child.on("error", (err) => {
      clearTimeout(timer);
      resolve({ code: -1, stdout, stderr: `${stderr}${err.message}`, timedOut });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code: code ?? -1, stdout, stderr, timedOut });
    });
    child.stdin.end(`set -o pipefail\n${script}\n`);
  });
}

/** stdout, or an error carrying stderr / the timeout. */
export async function runOk(target, script, options) {
  const r = await runScript(target, script, options);
  if (r.timedOut) throw new Error(`timed out after ${(options?.timeoutMs ?? 60_000) / 1000} s\n${r.stdout}${r.stderr}`.trim());
  if (r.code !== 0) throw new Error(`exit ${r.code}\n${r.stderr || r.stdout}`.trim());
  return r.stdout;
}
