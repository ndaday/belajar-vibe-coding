import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is required');
}

// Gunakan koneksi tunggal (single connection) untuk setup sederhana
const connection = await mysql.createConnection(databaseUrl);

export const db = drizzle(connection);
