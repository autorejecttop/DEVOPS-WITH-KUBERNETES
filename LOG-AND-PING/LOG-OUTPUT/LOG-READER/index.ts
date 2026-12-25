Bun.serve({
  port: process.env.PORT ?? 3000,
  routes: {
    "/": async () => {
      const logOutput =
        (await Bun.file("/usr/src/app/files/log.txt").text()) + ".";
      const pingPong = `Ping / Pongs: ${await Bun.file("/usr/src/app/files/pings.txt").text()}`;
      return new Response(logOutput + "\n" + pingPong);
    },
  },
});
