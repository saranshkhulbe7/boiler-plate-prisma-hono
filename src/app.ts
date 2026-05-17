import { Hono } from "hono";
import { logger } from "hono/logger";
import { routes } from "@/src/routes";

export const app = new Hono();
app.use(logger());

app.route("/", routes);
