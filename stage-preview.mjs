import { cpSync } from "node:fs";

// Mirror Vite output for the existing repository-root preview deployment.
cpSync("dist", ".", { recursive: true });
