let pings = 0;

Bun.serve({
  port: process.env.PORT ?? 3000,
  routes: {
    "/pingpong": () => {
      const response = new Response(`pong ${pings}`);
      pings += 1;

      return response;
    },
  },
});
