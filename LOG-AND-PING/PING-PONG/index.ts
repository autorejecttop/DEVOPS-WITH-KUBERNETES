const pings_filepath = "/usr/src/app/files/pings.txt";
const pings_file = Bun.file(pings_filepath);

if (!(await pings_file.exists())) {
  Bun.write(pings_filepath, "0");
}

let pings = parseInt(await pings_file.text());

Bun.serve({
  port: process.env.PORT ?? 3000,
  routes: {
    "/pingpong": () => {
      const response = new Response(`pong ${pings}`);
      pings += 1;

      pings_file.write(pings.toString());

      return response;
    },
    "/pings": () => new Response(pings.toString()),
  },
});
