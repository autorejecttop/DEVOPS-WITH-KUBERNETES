const randomString = crypto.randomUUID();

let datetime = new Date().toISOString();

console.log(`${datetime}: ${randomString}`);
Bun.write("/usr/src/app/files/log.txt", `${datetime}: ${randomString}`);

setInterval(() => {
  datetime = new Date().toISOString();

  console.log(`${datetime}: ${randomString}`);
  Bun.write("/usr/src/app/files/log.txt", `${datetime}: ${randomString}`);
}, 5000);
