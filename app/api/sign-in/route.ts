import { NextResponse } from "next/server";
import mysql, { RowDataPacket } from "mysql2/promise";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "testdb",
};

type User = {
  id: number;
  name: string;
  email: string;
};

export async function POST(req: Request) {
  try {
    // قراءة بيانات البريد الإلكتروني وكلمة المرور من الجسم
    const { email, password } = (await req.json()) as { email: string; password: string };

    // الاتصال بقاعدة البيانات
    const connection = await mysql.createConnection(dbConfig);

    // تنفيذ الاستعلام مع النوع الصحيح
    const [rows] = await connection.execute<RowDataPacket[] & User[]>(
      "SELECT id, name, email FROM users WHERE email=? AND password=?",
      [email, password]
    );

    await connection.end();

    // التحقق من صحة البيانات
    if (rows.length === 0) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const user = rows[0];

    // إنشاء كوكي باسم المستخدم
    const response = NextResponse.json({ username: user.name });
    response.cookies.set({
      name: "user",
      value: user.name,
      httpOnly: false, // لتجربة IDOR من المتصفح
      path: "/",
      maxAge: 60 * 60 * 24, // يوم واحد
    });

    return response;
  } catch (err) {
    console.error("Error in sign-in:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
