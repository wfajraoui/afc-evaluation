// Run from the backend container with the intended administrator's email.
const mongoose = require("mongoose");
const { randomBytes, createHash } = require("node:crypto");
const { isEmail } = require("class-validator");
async function bootstrap() {
  const email = (process.argv[2] || "").trim().toLowerCase();
  if (!isEmail(email)) throw Error("Provide a valid email address.");
  const origin = new URL(process.env.OVH_AFC_ORIGIN).origin;
  await mongoose.connect(process.env.DATABASE_URI);
  const users = mongoose.connection.collection("userschemas");
  await users.createIndex({ email: 1 }, { unique: true });
  await users.createIndex({ bootstrap: 1 }, { unique: true, sparse: true });
  if (await users.findOne({ role: "admin", passwordHash: { $exists: true } }))
    throw Error("Admin already active.");
  const token = randomBytes(32).toString("hex");
  await users.updateOne(
    { bootstrap: true, email, passwordHash: { $exists: false } },
    {
      $set: {
        role: "admin",
        invitationHash: createHash("sha256").update(token).digest("hex"),
        expiresAt: new Date(Date.now() + 48 * 3600000),
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true },
  );
  console.log(origin + "/auth#invite=" + token);
}
bootstrap()
  .catch((e) => {
    console.error(
      e.code === 11000
        ? "Account or another admin invitation exists."
        : e.message,
    );
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
