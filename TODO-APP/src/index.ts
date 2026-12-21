import { Hono } from "hono";
import { html } from "hono/html";

const app = new Hono();

app.get("/", (c) => {
  return c.html(html`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>todo-app</title>
      </head>
      <body>
        <h1>Hello, world!</h1>
      </body>
    </html>
  `);
});

console.log(`Server started in port ${process.env.PORT ?? 3000}`);

export default {
  port: process.env.PORT ?? 3000,
  fetch: app.fetch,
};
