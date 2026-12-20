// proof.mjs: the staticsites.eu fixture proof script (docs/testing/fixture-kit/README.md).
// Runs before the framework build ("build": "node proof.mjs && astro build") from the site root.
// Writes public/proof.json and proof.data.json, the same object, for the page and for a tester.
// Node built-ins only. Copied into each fixture as is: do not edit the copy, edit the kit.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const config = JSON.parse(readFileSync(join(root, "proof.config.json"), "utf8"));

function commit() {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "unknown";
  }
}

// "pnpm/11.24.0 npm/? node/v24.22.1 linux x64" -> "pnpm"
function packageManager() {
  const agent = process.env.npm_config_user_agent;
  return agent ? agent.split("/")[0] : null;
}

const variables = {};
for (const name of config.variables ?? []) variables[name] = process.env[name] ?? null;

// Presence and length only: never the value, never any encoding of it.
const secrets = {};
for (const name of config.secrets ?? []) {
  const value = process.env[name];
  secrets[name] = { present: value !== undefined, length: value === undefined ? 0 : value.length };
}

let extra = {};
const extraFile = join(root, "proof.extra.mjs");
if (existsSync(extraFile)) {
  const mod = await import(pathToFileURL(extraFile).href);
  extra = (await mod.default()) ?? {};
}

const proof = {
  fixture: config.fixture,
  case: config.case,
  commit: commit(),
  node: process.version,
  packageManager: packageManager(),
  variables,
  secrets,
  extra,
};

const json = JSON.stringify(proof, null, 2) + "\n";
mkdirSync(join(root, "public"), { recursive: true });
writeFileSync(join(root, "public", "proof.json"), json);
writeFileSync(join(root, "proof.data.json"), json);
console.log(`proof: wrote public/proof.json and proof.data.json for ${proof.fixture}`);
