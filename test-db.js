const { PrismaClient } = require('@prisma/client');
const fs = require('fs');

const log = (msg) => {
  console.log(msg);
  fs.appendFileSync('db-test.log', msg + '\n');
};

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  try {
    log('Connecting to database...');
    await prisma.$connect();
    log('Connected successfully!');

    // Try a simple query
    const count = await prisma.user.count();
    log(`User count: ${count}`);

  } catch (e) {
    log('Database connection failed: ' + e.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
