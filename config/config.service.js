import { config } from "dotenv";
import path from "path";

const mode = process.env.NODE_ENV?.trim() || "development";

const envFileName =
  mode === "production" ? ".env.production" : ".env.development";
const fullPath = path.relative(process.cwd(), "config ", envFileName);

config({ path: fullPath });

console.log(`Checking config for: ${mode} mode 🛠️`);
console.log(`Loading file from: ${fullPath}`);

export const NODE_ENV = mode;
export const port = process.env.PORT || 3000;

export const SALT_ROUND = parseInt(process.env.SALT_ROUND || "8");

export const EMAIL_USER = process.env.EMAIL_USER;
export const EMAIL_PASS = process.env.EMAIL_PASS;
