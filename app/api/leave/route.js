import { pool } from "@/lib/db";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function POST(req) {

    const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET
    });

    const body = await req.json();

    await pool.query(
        `INSERT INTO leaves(employee_id,from_date,to_date,reason)
     VALUES($1,$2,$3,$4)`,
        [token.sub, body.from_date, body.to_date, body.reason]
    );

    return NextResponse.json({ message: "Leave Applied" });
}


// export async function GET(req) {

//   const token = await getToken({
//     req,
//     secret: process.env.NEXTAUTH_SECRET
//   });

//   if (!token || token.role !== "admin") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

//   const result = await pool.query(`
//     SELECT 
//       leaves.id,
//       users.first_name || ' ' || users.last_name AS employee_name,
//       leaves.from_date,
//       leaves.to_date,
//       leaves.reason,
//       leaves.status
//     FROM leaves
//     JOIN users ON users.id = leaves.employee_id
//     ORDER BY leaves.from_date DESC
//   `);

//   return NextResponse.json(result.rows);
// }


export async function GET(req) {

    const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET
    });

    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let result;

    if (token.role === "admin") {

        result = await pool.query(`
      SELECT 
        leaves.id,
        users.first_name || ' ' || users.last_name AS employee_name,
        TO_CHAR(leaves.from_date,'YYYY-MM-DD') AS from_date,
        TO_CHAR(leaves.to_date,'YYYY-MM-DD') AS to_date,
        leaves.reason,
        leaves.status,leaves.admin_reason
      FROM leaves
      JOIN users ON users.id = leaves.employee_id
      ORDER BY leaves.from_date DESC
    `);

    } else {

        result = await pool.query(`
      SELECT 
        id,
        TO_CHAR(from_date,'YYYY-MM-DD') AS from_date,
        TO_CHAR(to_date,'YYYY-MM-DD') AS to_date,
        reason,
        admin_reason,
        status
      FROM leaves
      WHERE employee_id = $1
      ORDER BY from_date DESC
    `, [token.sub]);

    }

    return NextResponse.json(result.rows);
}

export async function PUT(req) {

    const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET
    });

    if (!token || token.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { id, status, admin_reason } = await req.json();

    await pool.query(
        `UPDATE leaves 
   SET status = $1, admin_reason = $2 
   WHERE id = $3`,
        [status, admin_reason, id]
    );

    return NextResponse.json({ message: "Leave Updated" });
}