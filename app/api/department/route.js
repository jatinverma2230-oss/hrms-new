import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const { departmentName, description } = body;



    const query = `
      INSERT INTO departments (department_name, description)
      VALUES ($1, $2)
      RETURNING *;
    `;

    const values = [departmentName, description];

    const result = await pool.query(query, values);

    return NextResponse.json(result.rows[0], { status: 201 });

  } catch (error) {
    
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Department already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "DB Insert Failed" },
      { status: 500 }
    );
  }
}



export async function GET() {
  try {
    const query = `
      SELECT id, department_name, description, created_at
      FROM departments
      ORDER BY id ;
    `;

    const result = await pool.query(query);

    return NextResponse.json(result.rows, { status: 200 });
  } catch (error) {
    console.error("GET departments error:", error);
    return NextResponse.json(
      { error: "DB Fetch Failed" },
      { status: 500 }
    );
  }
}




export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  await pool.query("DELETE FROM departments WHERE id = $1", [id]);

  return NextResponse.json({ message: "Deleted" });
}
