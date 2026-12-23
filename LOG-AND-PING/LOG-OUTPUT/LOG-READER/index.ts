Bun.serve({
  port: process.env.PORT ?? 3000,
  routes: {
    "/": async () =>
      new Response(await Bun.file("/usr/src/app/files/log.txt").text()),
  },
});
