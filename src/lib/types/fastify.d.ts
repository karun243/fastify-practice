import "fastify";
import { EnvConfig } from "../env.schema";

declare module "fastify" {
  interface FastifyInstance {
    config: EnvConfig;
  }
}
