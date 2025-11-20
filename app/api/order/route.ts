import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/app/utils/supabaseadminclient";
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { name, email, productId } = await request.json();

    if (!name || !productId) {
      return NextResponse.json({ message: "Missing Required Fields" }, { status: 400 })
    }
    const { data, error } = await supabaseAdmin.from("orders").insert({
      email: email,
      name: name,
      productId: productId,
      status: 'confirmed',
      created_at: new Date()
    })
      .select()

    if (error) throw error;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
    const mailinfo = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Order Confirmation',
      text: `Hello ${name} , your Order was placed successfully !`
    })

  } catch (err) {
    console.error('error placing order', err)
    return NextResponse.json({ message: 'Failed to place error' }, { status: 500 })
  }
  return NextResponse.json({ message: 'Order placed sucessfully ! , Email sent.' }, { status: 200 })
}
