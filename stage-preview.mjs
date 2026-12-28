import { cpSync } from "node:fs";

// Support the existing Workers Builds command when it overrides assets with ".".
// Only stage the generated site in a disposable Cloudflare checkout.
if (process.env.WORKERS_CI === "1") {
  cpSync("dist", ".", { recursive: true });
}
