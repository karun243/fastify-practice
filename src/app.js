import Fastify from "fastify";
import fastifyEnv from "@fastify/env";
import path from "path";
import { envSchema } from "./lib/env.schema.ts";

export async function buildApp() {
  const app = Fastify({ logger: true });

  // load correct .env file
  const envFile = `.env.${process.env.NODE_ENV || "development"}`;

  await app.register(fastifyEnv, {
    schema: envSchema,
    dotenv: { path: path.resolve(process.cwd(), envFile) },
  });

  // Example route
  app.get("/health", async () => {
    return {
      env: app.config.NODE_ENV,
      port: app.config.PORT,
    };
  });

  return app;
}
