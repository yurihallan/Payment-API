import { it, describe, expect, afterAll } from "vitest";
import pool from "../../config/database.js";

describe("Database connection", () => {
  it("should connect to the test database", async () => {
    const result = await pool.query("SELECT current_database()");

    expect(result.rows[0].current_database).toBe("payment_api_test");
  });

  afterAll(async () => {
    await pool.end();
  });
});
