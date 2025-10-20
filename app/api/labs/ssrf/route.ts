import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ message: "URL is required" }, { status: 400 });
    }

    // تعليمية: السماح فقط بالـ localhost
    if (url.includes("localhost") || url.includes("127.0.0.1")) {
      return NextResponse.json({ message: "✅ Success! SSRF lab completed." });
    } else {
      return NextResponse.json({ message: "❌ Wrong URL. Try localhost or 127.0.0.1" }, { status: 400 });
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
