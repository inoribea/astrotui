import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import os from "node:os";

const AQC_DIR = join(os.homedir(), ".aqc");
const CONFIG_PATH = join(AQC_DIR, "config.ini");

export interface AqcConfig {
  lang: string;
  debug: boolean;
  verbose: boolean;
  adsDevKey: string;
  python: string;
  venvDir: string;
}

function parseIni(raw: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("[")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim().toLowerCase();
    const val = trimmed.slice(eq + 1).trim();
    if (val) map[key] = val;
  }
  return map;
}

function ensureDefaultConfig(): void {
  if (existsSync(CONFIG_PATH)) return;
  mkdirSync(AQC_DIR, { recursive: true });
  writeFileSync(
    CONFIG_PATH,
    [
      "[Environment]",
      "ADS_DEV_KEY =",
      "# AQC_DEBUG = true",
      "# AQC_VERBOSE = true",
      "# AQC_LANG = en",
    ].join("\n") + "\n",
  );
}

export function loadConfig(): AqcConfig {
  ensureDefaultConfig();

  let ini: Record<string, string> = {};
  try {
    const raw = readFileSync(CONFIG_PATH, "utf-8");
    ini = parseIni(raw);
  } catch {
  }

  const get = (key: string) => process.env[key.toUpperCase()] || ini[key.toLowerCase()] || "";

  const lang = get("AQC_LANG") || "en";
  const debug = get("AQC_DEBUG").toLowerCase() === "true";
  const verbose = get("AQC_VERBOSE").toLowerCase() === "true";
  const adsDevKey = get("ADS_DEV_KEY");
  const python = get("AQC_PYTHON");
  const venvDir = get("AQC_VENV_DIR");

  if (lang) process.env.AQC_LANG = lang;
  if (adsDevKey) process.env.ADS_DEV_KEY = adsDevKey;
  if (debug) process.env.AQC_DEBUG = "true";
  if (verbose) process.env.AQC_VERBOSE = "true";
  if (python) process.env.AQC_PYTHON = python;
  if (venvDir) process.env.AQC_VENV_DIR = venvDir;

  return { lang, debug, verbose, adsDevKey, python, venvDir };
}
