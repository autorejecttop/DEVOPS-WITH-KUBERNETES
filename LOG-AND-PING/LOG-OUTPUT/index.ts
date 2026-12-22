const randomString = crypto.randomUUID();

console.log(`${new Date().toISOString()}: ${randomString}`);

setInterval(() => {
  console.log(`${new Date().toISOString()}: ${randomString}`);
}, 5000);

Bun.serve({
  port: process.env.PORT ?? 3000,
  routes: {
    "/": () => new Response(`${new Date().toISOString()}: ${randomString}`),
  },
});
