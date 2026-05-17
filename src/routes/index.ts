import { Hono } from "hono";
import { userRouter } from "@/src/routes/user";

export const routes = new Hono();

routes.route("/users", userRouter);
