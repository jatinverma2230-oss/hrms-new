import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {

  const result = await pool.query(`
    SELECT id,
    first_name || ' ' || last_name AS name
    FROM users
    WHERE role='employee'
  `);

  return NextResponse.json(result.rows);
}