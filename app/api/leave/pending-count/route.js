
import { pool } from "@/lib/db";
export async function GET() {
  const result = await pool.query(
    "SELECT COUNT(*) FROM leaves WHERE status = 'pending'"
  );

  return Response.json({
    count: parseInt(result.rows[0].count)
  });
}