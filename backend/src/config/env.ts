import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.string().default("5001"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  MONGODB_URI: z.string().optional().default(""),
  JWT_ACCESS_SECRET: z
    .string()
    .min(32, "JWT_ACCESS_SECRET must be at least 32 chars")
    .default("internflow_default_access_secret_key_min_32_chars_2026"),
  JWT_REFRESH_SECRET: z
    .string()
    .min(32, "JWT_REFRESH_SECRET must be at least 32 chars")
    .default("internflow_default_refresh_secret_key_min_32_chars_2026"),
  JWT_ACCESS_EXPIRY: z.string().default("15m"),
  JWT_REFRESH_EXPIRY: z.string().default("7d"),
  FRONTEND_URL: z.string().url("FRONTEND_URL must be a valid URL").default("http://localhost:5173"),
  BCRYPT_SALT_ROUNDS: z.string().default("12"),
  MAX_FILE_SIZE: z.string().default("10485760"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error("[ENV] Invalid environment variables:", _env.error.format());
  process.exit(1);
}

export const env = _env.data;
