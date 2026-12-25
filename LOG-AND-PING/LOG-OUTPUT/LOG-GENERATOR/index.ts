const randomString = crypto.randomUUID();

let datetime = new Date().toISOString();

console.log(`${datetime}: ${randomString}`);
await Bun.write("/usr/src/app/files/log.txt", `${datetime}: ${randomString}`);

setInterval(async () => {
  datetime = new Date().toISOString();

  console.log(`${datetime}: ${randomString}`);
  await Bun.write("/usr/src/app/files/log.txt", `${datetime}: ${randomString}`);
}, 5000);
