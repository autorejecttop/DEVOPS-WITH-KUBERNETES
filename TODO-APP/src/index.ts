import { Hono } from "hono";
import { serveStatic } from "@hono/bun";

const app = new Hono();

app.use(
  "/files/todo-app_image.jpg",
  serveStatic({
    path: "./files/todo-app_image.jpg",
  }),
);

app.get("/", async (c) => {
  const imageFilepath = "./files/todo-app_image.jpg";
  const imageFile = Bun.file(imageFilepath);
  const imageExists = await imageFile.exists();

  const timestampFilepath = "./files/todo-app_timestamp.txt";
  const timestampFile = Bun.file(timestampFilepath);
  const timestampExists = await timestampFile.exists();

  let isExpired = true;

  if (imageExists && timestampExists) {
    const timestampText = (await timestampFile.text()).trim();
    const imageTimestamp = new Date(timestampText);

    isExpired = Date.now() > imageTimestamp.getTime() + 10 * 60 * 1000;
  }

  if (!imageExists || !timestampExists || isExpired) {
    const response = await fetch("https://picsum.photos/1200");
    await Bun.write(imageFilepath, await response.blob());
    await Bun.write(timestampFilepath, new Date().toISOString());
  }

  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>todo-app</title>
      </head>
      <body>
        <div style="max-width: 32rem; margin: 2rem auto; display: flex; align-items: center; flex-direction: column;">
          <h1>Todo App</h1>
          <img src="/files/todo-app_image.jpg" width="100%" />
          <p>DevOps with Kubernetes 2026</p>
        </div>
      </body>
    </html>,
  `);
});

console.log(`Server started in port ${process.env.PORT ?? 3000}`);

export default {
  port: process.env.PORT ?? 3000,
  fetch: app.fetch,
};
