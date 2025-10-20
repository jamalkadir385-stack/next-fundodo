import { NextResponse } from "next/server";
import mysql, { ResultSetHeader } from "mysql2/promise";

// إعداد الاتصال بقاعدة البيانات (pool = اتصال دائم)
const pool = mysql.createPool({
  host: "localhost",     // لو قاعدة البيانات على نفس السيرفر
  user: "root",          // غيّرها حسب اسم مستخدم MySQL
  password: "",          // ضع الباسورد هنا
  database: "testdb",    // قاعدة البيانات اللي أنشأتها
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body as {
      name: string;
      email: string;
      password: string;
    };

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields required" },
        { status: 400 }
      );
    }

    // تنفيذ استعلام الإدخال
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password]
    );

    return NextResponse.json(
      {
        message: "User registered successfully",
        userId: result.insertId, // بدون any 👌
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error in signup:", err);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
