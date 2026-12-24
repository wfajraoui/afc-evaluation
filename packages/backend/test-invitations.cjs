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
    const preview = (bearer, role, path = "me", method = "GET") =>
      fetch(url + "/auth/" + path, {
        method,
        headers: { Authorization: "Bearer " + bearer, "X-AFC-Preview": role },
      });
    for (const role of ["member", "coach", "admin"]) {
      const profile = await (await preview(admin, role)).json();
      assert.equal(profile.role, role);
      assert.equal(profile.owner, false);
      assert.equal(profile.preview, true);
      assert.equal((await preview(admin, role, "team")).status, role === "admin" ? 200 : 403);
      assert.equal((await preview(admin, role, "role", "POST")).status, 403);
    }
    assert.equal((await preview(coach, "admin")).status, 403);
    assert.equal((await preview(admin, "owner")).status, 403);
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
    async function read(path, bearer, status = 200) {
      const res = await fetch(url + path, {
        headers: { Authorization: "Bearer " + bearer },
      });
      assert.equal(res.status, status);
      return res.json();
    }
    const team = await read("/auth/team", admin);
    assert.equal(team.length, 4);
    assert.ok(!JSON.stringify(team).includes("Hash"));
    const owner = team.find((row) => row.owner).id;
    const target = team.find((row) => row.email === m).id;
    const pending = team.find((row) => row.email === x).id;
    const role = (actor, id, role, status) =>
      post("role", { id, role }, actor, status);
    await read("/auth/team", coach, 403);
    await read("/auth/team", member, 403);
    await role(member, target, "admin", 403);
    await role(admin, owner, "member", 403);
    await role(admin, pending, "admin", 409);
    await role(admin, target, "owner", 400);
    await role(admin, target, "admin", 201);
    assert.equal((await read("/auth/me", member)).role, "admin");
    await read("/auth/team", member);
    await role(member, owner, "coach", 403);
    await role(admin, target, "member", 201);
    await read("/auth/team", member, 403);
    await post("revoke", { id: target }, admin, 409);
    await post("revoke", { id: pending }, coach, 403);
    await post("revoke", { id: pending }, admin);
    const fresh = await invite(admin, x, "coach");
    const rows = await read("/auth/team", admin);
    await post("revoke", { id: rows.find((row) => row.email === x).id }, admin);
    await reg(x, fresh.token, 403);
    for (const [path, actor] of [
      ["grades", coach],
      ["fighters", member],
      ["evaluations", member],
    ]) {
      const res = await fetch(url + "/" + path, {
        method: "POST",
        headers: { Authorization: "Bearer " + actor },
      });
      assert.equal(res.status, 403);
    }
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
