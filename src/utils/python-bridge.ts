import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import os from "node:os";
import { loadConfig } from "./config.js";
import { extractWarningLines } from "./result-format.js";

export { loadConfig } from "./config.js";

const BIN_DIR = process.platform === "win32" ? "Scripts" : "bin";
const PYTHON_BIN = process.platform === "win32" ? "python.exe" : "python";
const DEFAULT_VENV_ROOT = join(os.homedir(), ".cache", "astroquery-cli");

function getVenvDir(): string {
  return join(process.env.AQC_VENV_DIR || DEFAULT_VENV_ROOT, "venv");
}

function getVenvPython(): string {
  return join(getVenvDir(), BIN_DIR, PYTHON_BIN);
}

function findPython(): string | null {
  const candidates = process.env.AQC_PYTHON
    ? [process.env.AQC_PYTHON]
    : ["python3", "python"];

  for (const cmd of candidates) {
    const r = spawnSync(cmd, ["--version"], { stdio: "ignore" });
    if (r.status === 0) return cmd;
  }
  return null;
}

function ensureVenv(pythonCmd: string): void {
  const venvPython = getVenvPython();
  if (existsSync(venvPython)) return;

  const venvDir = getVenvDir();
  mkdirSync(venvDir, { recursive: true });
  const r = spawnSync(pythonCmd, ["-m", "venv", venvDir], { stdio: "pipe" });
  if (r.status !== 0) {
    throw new Error("Failed to create virtual environment. Is Python 3 available?");
  }
}

function ensureCliInstalled(): void {
  const venvPython = getVenvPython();
  if (process.env.AQC_FORCE_INSTALL !== "1") {
    const check = spawnSync(venvPython, ["-m", "pip", "show", "inoribea-astrocli"], {
      stdio: "ignore",
    });
    if (check.status === 0) return;
  }

  const r = spawnSync(
    venvPython,
    ["-m", "pip", "install", "--upgrade", "pip", "inoribea-astrocli"],
    { stdio: "pipe" },
  );
  if (r.status !== 0) {
    throw new Error("Failed to install inoribea-astrocli. Check network / PyPI access.");
  }
}

export interface QueryResult {
  ok: boolean;
  data: string;
  warnings?: string[];
  error?: string;
  errorType?: "syntax" | "runtime" | "network" | "unknown";
}

function parsePythonError(stderr: string): { message: string; type: QueryResult["errorType"] } {
  const lines = stderr.split("\n");
  
  if (stderr.includes("IndentationError")) {
    const match = stderr.match(/IndentationError: (.+)/);
    return {
      message: match ? `Python syntax error: ${match[1]}` : "Python syntax error (indentation)",
      type: "syntax",
    };
  }
  
  if (stderr.includes("SyntaxError")) {
    const match = stderr.match(/SyntaxError: (.+)/);
    return {
      message: match ? `Python syntax error: ${match[1]}` : "Python syntax error",
      type: "syntax",
    };
  }

  if (stderr.includes("MarkupError")) {
    const match = stderr.match(/MarkupError: (.+)/);
    return {
      message: match ? `Backend rendering error: ${match[1]}` : "Backend rendering error (Rich markup)",
      type: "runtime",
    };
  }
  
  if (stderr.includes("ImportError") || stderr.includes("ModuleNotFoundError")) {
    return {
      message: "Python module not found. The backend may need to be reinstalled.",
      type: "runtime",
    };
  }
  
  if (stderr.includes("ConnectionError") || stderr.includes("Timeout") || stderr.includes("Network")) {
    return {
      message: "Network error. Please check your internet connection.",
      type: "network",
    };
  }
  
  if (stderr.includes("FileNotFoundError")) {
    return {
      message: "Python backend not found. Please reinstall the package.",
      type: "runtime",
    };
  }
  
  const lastLine = lines.filter(l => l.trim() && !l.trim().startsWith("File ") && !l.trim().startsWith("│") && !l.trim().startsWith("╭") && !l.trim().startsWith("╰")).pop();
  return {
    message: lastLine || "Query failed with unknown error",
    type: "unknown",
  };
}

export function ensureEnvironment(): void {
  const pythonCmd = findPython();
  if (!pythonCmd) {
    throw new Error("Python 3 not found. Set AQC_PYTHON to specify interpreter path.");
  }
  ensureVenv(pythonCmd);
  ensureCliInstalled();
}

export function runQuery(args: string[]): QueryResult {
  const venvPython = getVenvPython();
  const fullArgs = ["-m", "src.main", ...args];
  const r = spawnSync(venvPython, fullArgs, {
    stdio: ["pipe", "pipe", "pipe"],
    maxBuffer: 10 * 1024 * 1024,
    env: { ...process.env, NO_COLOR: "1", TERM: "dumb" },
  });

  const stdout = r.stdout?.toString("utf-8").trim() ?? "";
  const stderr = r.stderr?.toString("utf-8").trim() ?? "";

  if (r.status === 0) {
    return { ok: true, data: stdout, warnings: extractWarningLines(stderr) };
  }
  
  const { message, type } = parsePythonError(stderr || stdout);
  return { 
    ok: false, 
    data: message, 
    error: message,
    errorType: type,
  };
}
