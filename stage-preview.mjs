import { cpSync } from "node:fs";

// Support the existing Workers Builds command when it overrides assets with ".".
// Stage in a Cloudflare checkout or on an explicit manual refresh.
if (process.env.WORKERS_CI === "1" || process.argv.includes("--refresh")) {
  cpSync("dist", ".", { recursive: true });
}
