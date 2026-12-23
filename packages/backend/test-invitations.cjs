const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { MongoMemoryServer } = require("mongodb-memory-server-core");
async function run() {
  const mongo = await MongoMemoryServer.create();
  let app;
  try {
    process.env.DATABASE_URI = mongo.getUri("test");
    process.env.OVH_AFC_ORIGIN = "https://example.test";
    const email = "admin@example.org",
      password = "testing-123";
    const token = execFileSync("node", ["bootstrap-admin.cjs", email], {
      encoding: "utf8",
    })
      .trim()
      .split("#invite=")[1];
    const { NestFactory } = require("@nestjs/core");
    const { AppModule } = require("./dist/app.module");
    app = await NestFactory.create(AppModule, {
      logger: ["error"],
      abortOnError: false,
    });
    app.useGlobalPipes(
      new (require("@nestjs/common").ValidationPipe)({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.listen(0, "127.0.0.1");
    const url = await app.getUrl();
    async function post(route, body, bearer, expected = 201) {
      const res = await fetch(url + "/auth/" + route, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + bearer,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (expected)
        assert.equal(res.status, expected, JSON.stringify(data.message));
      return { ...data, status: res.status };
    }
    const reg = (email, token, status) =>
      post("register", { email, password, token }, null, status);
    const invite = (actor, email, role, status) =>
      post("invitations", { email, role }, actor, status);
    await reg(email, undefined, 400);
    await reg("wrong@example.org", token, 403);
    const admin = (await reg(email, token)).accessToken;
    await reg(email, token, 403);
    const c = "coach@example.org",
      m = "member@example.org";
    await invite(admin, m, "admin", 400);
    const coach = (await reg(c, (await invite(admin, c, "coach")).token))
      .accessToken;
    await invite(coach, m, "coach", 403);
    await invite(coach, c, "member", 409);
    const first = await invite(coach, m, "member");
    const second = await invite(coach, m, "member");
    await reg(m, first.token, 403);
    const results = await Promise.all([
      reg(m, second.token, 0),
      reg(m, second.token, 0),
    ]);
    assert.deepEqual(results.map((r) => r.status).sort(), [201, 403]);
    const member = (await post("login", { email: m, password })).accessToken;
    await invite(member, "x@example.org", "member", 403);
    const x = "x@example.org";
    const expired = await invite(admin, x, "member");
    await app
      .get(require("@nestjs/mongoose").getConnectionToken())
      .collection("userschemas")
      .updateOne({ email: x }, { $set: { expiresAt: new Date(0) } });
    await reg(x, expired.token, 403);
    console.log("PASS");
  } finally {
    await app?.close();
    await mongo.stop();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
