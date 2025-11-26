//src/db/prismaClient.js
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
// Ensure environment variables are loaded if using process.env
// If you use a framework that loads env variables automatically, this line isn't needed.
// import 'dotenv/config'; 

// Create a connection pool or a direct connection
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  // You can still configure other options like logging here if needed
  // log: ['query', 'info', 'warn', 'error'], 
});

export default prisma;
