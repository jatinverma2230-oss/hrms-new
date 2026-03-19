


import { pool } from "@/lib/db";

import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function GET(req) {
    
const { searchParams } = new URL(req.url);
const department = searchParams.get("department") || "";
const position = searchParams.get("position") || "";
const date = searchParams.get("date") || "";
const employee=searchParams.get("employee")|| "";

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });
 
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let result;

  if (token.role === "admin") {

       result = await pool.query(`
 
SELECT 
   attendance.employee_id,
   users.job_position,
   users.department,
   TO_CHAR(attendance.date, 'YYYY-MM-DD') AS date,
   users.first_name || ' ' || users.last_name AS name,
   TO_CHAR(MIN(attendance.login_time), 'HH24:MI:SS') AS login_time,
   TO_CHAR(MAX(attendance.logout_time), 'HH24:MI:SS') AS logout_time,
   TO_CHAR(
     SUM(attendance.logout_time - attendance.login_time),
     'HH24:MI:SS'
   ) AS total_hours
FROM attendance
JOIN users ON users.id = attendance.employee_id
WHERE users.role = 'employee'
AND ($1 = '' OR users.department = $1)
AND ($2 = '' OR users.job_position = $2)
AND ($3 = '' OR attendance.date = $3::date)
AND ($4 = '' OR attendance.employee_id = $4::int) 
GROUP BY 
  attendance.employee_id,
  attendance.date,
  users.first_name,
  users.last_name,
  users.job_position,
  users.department
ORDER BY attendance.date DESC;
 `,
[department,position,date,employee]
);

  } else {

    result = await pool.query(
      `
    SELECT 
        attendance.employee_id,
		    TO_CHAR(attendance.date, 'YYYY-MM-DD') AS date,
        users.first_name || ' ' || users.last_name AS name,
        TO_CHAR(MIN(attendance.login_time), 'HH24:MI:SS') AS login_time,
        TO_CHAR(MAX(attendance.logout_time), 'HH24:MI:SS') AS logout_time,
        TO_CHAR(
        SUM(attendance.logout_time - attendance.login_time),
       'HH24:MI:SS'
        ) AS total_hours
        FROM attendance
        JOIN users ON users.id = attendance.employee_id
	      where  users.role='employee'
        GROUP BY attendance.employee_id, attendance.date, users.first_name, users.last_name
        HAVING attendance.employee_id = $1
        ORDER BY total_hours DESC
      `,
      [token.sub]
    );

  }

  return NextResponse.json(result.rows);
}

