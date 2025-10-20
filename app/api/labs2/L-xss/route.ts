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
    const { name, feedback } = await req.json();

    if (!name || !feedback) {
      return NextResponse.json({ message: "Name and feedback are required" }, { status: 400 });
    }

    const connection = await mysql.createConnection(dbConfig);

    const sql = "INSERT INTO feedback (name, feedback) VALUES (?, ?)";
    await connection.execute(sql, [name, feedback]);

    await connection.end();

    return NextResponse.json({
      message: "✅ Feedback saved successfully!",
      name,
      feedback,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
