import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {

  const { searchParams } = new URL(req.url);

  const employeeId = searchParams.get("employee_id");
  const date = searchParams.get("date");

  const result = await pool.query(
    `SELECT 
      id,
      TO_CHAR(login_time,'HH24:MI:SS') AS login_time,
      TO_CHAR(logout_time,'HH24:MI:SS') AS logout_time,
      TO_CHAR((logout_time-login_time),'HH24:MI:SS') AS total_hrs
     FROM attendance
     WHERE employee_id=$1
     AND date=$2
     ORDER BY login_time`,
    [employeeId, date]
  );

  return NextResponse.json(result.rows);
}