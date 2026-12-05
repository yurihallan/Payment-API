import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;
const isTest = process.env.NODE_ENV === "test";

if (isTest && !process.env.DATABASE_URL_TEST) {
  throw new Error("DATABASE_URL_TEST is not configured");
}

const pool = new Pool({
  ...(isTest
    ? { connectionString: process.env.DATABASE_URL_TEST }
    : {
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT),
      }),

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export default pool;
