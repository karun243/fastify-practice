import type { FromSchema } from "json-schema-to-ts";

export const envSchema = {
  type: "object",
  required: ["PORT", "NODE_ENV"],
  properties: {
    NODE_ENV: { type: "string", default: "development" },
    PORT: { type: "number", default: 3000 },
    MONGO_URI: { type: "string" },
    JWT_SECRET: { type: "string" },
    JWT_EXPIRES_IN: { type: "string", default: "1d" },
  },
} as const;

export type EnvConfig = FromSchema<typeof envSchema>;
