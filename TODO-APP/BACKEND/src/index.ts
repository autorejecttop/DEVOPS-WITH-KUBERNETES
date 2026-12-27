import { Hono } from "hono";

const app = new Hono();

let todos = [
  {
    id: 1,
    title: "Learn Kubernetes basics",
  },
  {
    id: 2,
    title: "Deploy application to cluster",
  },
  {
    id: 3,
    title: "Configure persistent volumes",
  },
];

app.get("/todos", (c) => {
  return c.json(todos);
});

app.post("/todos", async (c) => {
  const body = await c.req.parseBody();
  const newTodo = {
    id: Math.max(...todos.map((todo) => todo.id)) + 1,
    title: body.title as string, // ..., it's embarrassing
  };

  todos.push(newTodo);

  return c.redirect("/");
});

console.log(`Server started in port ${process.env.PORT ?? 3000}`);

export default {
  port: process.env.PORT ?? 3000,
  fetch: app.fetch,
};
