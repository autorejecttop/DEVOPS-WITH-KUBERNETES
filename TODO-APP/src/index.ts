import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

console.log(`Server started in port ${process.env.PORT ?? 3000}`);

export default {
  port: process.env.PORT ?? 3000,
  fetch: app.fetch,
};
