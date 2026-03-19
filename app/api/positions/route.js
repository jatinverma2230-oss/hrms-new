import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const result = await pool.query(
      `INSERT INTO positions (position_name, hierarchy_level)
       VALUES ($1,$2)
       RETURNING *`,
      [body.positionName, body.hierarchyLevel]
    );

    return NextResponse.json(result.rows[0], { status: 201 });

  } catch (error) {
    
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Position already exists" },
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
    const result = await pool.query(
      "SELECT * FROM positions ORDER BY id ASC"
    );

    return NextResponse.json(result.rows, { status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch positions" },
      { status: 500 }
    );
  }
}



export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  await pool.query("DELETE FROM positions WHERE id = $1", [id]);

  return NextResponse.json({ message: "Deleted" });
}



export async function PUT(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const body = await req.json();

    await pool.query(
      `UPDATE positions
       SET position_name=$1, hierarchy_level=$2
       WHERE id=$3`,
      [body.positionName, body.hierarchyLevel, id]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}