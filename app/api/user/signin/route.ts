import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/app/utils/supabaseClient";

const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const JWT_USER_PASSWORD = process.env.JWT_USER_PASSWORD;


export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        console.log("user Signin", { email, password });

        const { data: user, error } = await supabase.from("user").select("*").eq("email", email).maybeSingle();
        if (error) {
            return NextResponse.json({ message: "supabase error" }, { status: 500 })
        }
        if (!user) {
            console.log("no user found")
            return NextResponse.json({ message: "No User Registered " }, { status: 403 })
        }
        const validPass = await bcrypt.compare(password, user.password);
        if (!validPass) {
            return NextResponse.json({ message: "Invallid Creditials" }, { status: 403 })
        };
        console.log("JWT_USER_PASSWORD : ", process.env.JWT_USER_PASSWORD);
        if (!process.env.JWT_USER_PASSWORD) {
            throw new Error("JWT password is set variable");
        };

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_USER_PASSWORD, { expiresIn: '1h' })
        return NextResponse.json({ message: "signed in", token }, { status: 200 })
    } catch (err) {
        console.error("Signin error", err);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}