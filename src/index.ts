import { app } from "@/src/app";

export default {
  port: +(process.env.PORT || 4000),
  fetch: app.fetch,
};
