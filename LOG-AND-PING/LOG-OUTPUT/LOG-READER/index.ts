Bun.serve({
  port: process.env.PORT ?? 3000,
  routes: {
    "/": async () => {
      const logOutput =
        (await Bun.file("/usr/src/app/files/log.txt").text()) + ".";
      const pingPong = `Ping / Pongs: ${await (await fetch("http://ping-pong-svc:3456/pings")).text()}`;
      return new Response(logOutput + "\n" + pingPong);
    },
  },
});
