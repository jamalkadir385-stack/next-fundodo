import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "", // ضع الباسورد الصحيح
  database: "lab_db",
};

export async function POST(req: Request) {
  try {
    const { comment } = await req.json();
    if (!comment) {
      return NextResponse.json({ message: "Comment is required" }, { status: 400 });
    }

    const connection = await mysql.createConnection(dbConfig);
    const sql = "INSERT INTO osi_comments (comment) VALUES (?)";
    await connection.execute(sql, [comment]);
    await connection.end();

    return NextResponse.json({ message: "✅ Comment saved!" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const q = url.searchParams.get("q") || "";

    const connection = await mysql.createConnection(dbConfig);
    const sql = "SELECT comment FROM osi_comments WHERE comment LIKE ?";
    const [rows] = await connection.execute(sql, [`%${q}%`]);
    await connection.end();

    return NextResponse.json({ result: JSON.stringify(rows, null, 2) });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
