import { supabaseAdmin } from "@/app/utils/supabaseadminclient";
import { NextRequest, NextResponse } from "next/server";
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_ADMIN_PASSWORD = process.env.JWT_ADMIN_PASSWORD;

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    console.log("Signin attempt:", { email });

    const { data: admin, error } = await supabaseAdmin.from('admin').select('*').eq('email', email).maybeSingle();

    if (error) {
      console.log("Supabase error:", error);
      return NextResponse.json({ message: "Database error" }, { status: 500 });
    }

    if (!admin) {
      console.log("No user found");
      return NextResponse.json({ message: "User not registered" }, { status: 403 });
    }

    console.log("User found:", admin);

    const validPass = await bcrypt.compare(password, admin.password);
    if (!validPass) {
      console.log("Invalid password");
      return NextResponse.json({ message: "Invalid credentials" }, { status: 403 });
    }

    console.log("JWT_ADMIN_PASSWORD:", process.env.JWT_ADMIN_PASSWORD);
    if (!process.env.JWT_ADMIN_PASSWORD) {
      throw new Error("JWT_ADMIN_PASSWORD env variable is not set");
    }

    const token = jwt.sign({ id: admin.id, email: admin.email, role: 'admin', user_metadata: { role: "admin" } }, JWT_ADMIN_PASSWORD, { expiresIn: "1h" });
    return NextResponse.json({ message: "Signed in", token }, { status: 200 });
  } catch (err) {
    console.error("Signin error", err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
