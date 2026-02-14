import { NextResponse } from "next/server";

// In-memory user store for demonstration (replace with a real database in production)
const users: any[] = [];

export async function POST(request: Request) {
  try {
    const { name, username, email, password } = await request.json();

    if (!name || !username || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Check if user already exists
    if (users.some((u) => u.email === email || u.username === username)) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    // Add user (hash password in production)
    users.push({ name, username, email, password });

    // Simulate token (use JWT in production)
    const token = Buffer.from(email).toString("base64");

    return NextResponse.json({ message: "Signup successful", token }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
