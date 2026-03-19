

import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const query = `
      INSERT INTO users (
        first_name,
        last_name,
        contact,
        email,
        password,
        role,
        job_position,
        department,
        date_of_joining,
        employee_id
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *;
    `;

    const values = [
      body.firstName,
      body.lastName,
      body.contact,
      body.email,
      body.password,
      body.role,

     
      body.jobposition || null,
      body.department || null,
      body.dateofjoining || null,
      body.employeeId || null,
    ];

    const result = await pool.query(query, values);

    return NextResponse.json(result.rows[0], { status: 201 });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "DB Insert Failed" },
      { status: 500 }
    );
  }
}



export async function GET() {
  try {
    const query = `
      SELECT 
        id,
        first_name,
        last_name,
        contact,
        email,
        role,
        job_position,
        department,
        date_of_joining,
        employee_id,
        password,
        created_at
      FROM users
      WHERE role = 'employee'
      ORDER BY id ;
    `;

    const result = await pool.query(query);

    return NextResponse.json(result.rows, { status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "DB Fetch Failed" },
      { status: 500 }
    );
  }
}




export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    // delete attendance first
    await pool.query(
      "DELETE FROM attendance WHERE employee_id=$1",
      [id]
    );

    // then delete user
    await pool.query(
      "DELETE FROM users WHERE id=$1",
      [id]
    );

    return NextResponse.json(
      { message: "Employee deleted successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.log("DELETE employee error:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const body = await req.json();

    const id = body.id;

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const result = await pool.query(
      `UPDATE users SET 
         first_name=$1,
         last_name=$2,
         email=$3,
         job_position=$4,
         department=$5,
         contact=$6,
         employee_id=$7,
         password=$8
       WHERE id=$9
       RETURNING *`,
      [
        body.firstName,      
        body.lastName,
        body.email,
        body.jobposition,
        body.department,
        body.contact,
        body.employeeId,
        body.password,
        id,
      ]
    );

    return NextResponse.json(result.rows[0], { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Update Failed" }, { status: 500 });
  }
}