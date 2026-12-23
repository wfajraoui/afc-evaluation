// Disposable loopback-only browser fixture. Never use an existing database or uploads folder.
const { MongoMemoryServer } = require('mongodb-memory-server-core');
const { NestFactory } = require('@nestjs/core');
const { ValidationPipe } = require('@nestjs/common');
const { getConnectionToken } = require('@nestjs/mongoose');
const { randomUUID } = require('node:crypto');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const bcrypt = require('bcryptjs');

async function start() {
  const mongo = await MongoMemoryServer.create();
  const dir = mkdtempSync(path.join(tmpdir(), 'pulse-e2e-'));
  process.chdir(dir);
  const port = 43825;
  process.env.DATABASE_URI = mongo.getUri('pulse_test');
  process.env.JWT_SECRET = randomUUID();
  process.env.OVH_AFC_ORIGIN = 'http://127.0.0.1:' + port;
  const { AppModule } = require('./dist/app.module');
  const app = await NestFactory.create(AppModule, { logger: ['error'] });
  const stop = async () => {
    await app.close();
    await mongo.stop();
    process.chdir(__dirname);
    rmSync(dir, { recursive: true, force: true });
  };
  process.once('SIGTERM', stop);
  process.once('SIGINT', stop);
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );
  const db = app.get(getConnectionToken());
  const passwordHash = await bcrypt.hash('test-only-pulse', 10);
  await db.collection('userschemas').insertMany(
    ['admin', 'member', 'coach'].map((role) => ({
      role,
      email: role + '@example.org',
      passwordHash,
      ...(role === 'admin' ? { bootstrap: true } : {}),
    })),
  );
  const root = path.resolve(__dirname, '../frontend/dist');
  app.useStaticAssets(root);
  app.use((req, res, next) =>
    req.path.startsWith('/api/') || req.path.startsWith('/uploads/')
      ? next()
      : res.sendFile(path.join(root, 'index.html')),
  );
  await app.listen(port, '127.0.0.1');
}
start().catch((e) => {
  console.error(e);
  process.exit(1);
});
