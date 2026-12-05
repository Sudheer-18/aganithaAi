require('dotenv').config();

const app = require('./app');
const prisma = require('./config/database');

for (const name of ['DATABASE_URL', 'FRONTEND_URL']) {
  if (!process.env[name]) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
}

const port = Number(process.env.PORT || 5000);
const server = app.listen(port, () => {
  console.log(`PasteShare backend listening on port ${port}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
