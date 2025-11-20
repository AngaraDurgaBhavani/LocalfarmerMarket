

import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/app/utils/supabaseClient";
const bcrypt = require("bcrypt");

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();
    console.log("Admin Signup Request:", { name, email });

    if (!name || !email || !password)
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );

    const { data: existingAdmin } = await supabase
      .from("admin")
      .select("email")
      .eq("email", email)
      .single();

    const { data: existingUser } = await supabase
      .from("user")
      .select("email")
      .eq("email", email)
      .single();

    if (existingAdmin || existingUser)
      return NextResponse.json(
        { message: "Email already in use for user or admin" },
        { status: 409 }
      );

    const hashedPassword = await bcrypt.hash(password, 10);

    const { error: insertError } = await supabase
      .from("admin")
      .insert({ name, email, password: hashedPassword });

    if (insertError)
      return NextResponse.json(
        { message: insertError.message || "Database insertion failed" },
        { status: 500 }
      );

    return NextResponse.json(
      { message: "Admin signup successful" },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
