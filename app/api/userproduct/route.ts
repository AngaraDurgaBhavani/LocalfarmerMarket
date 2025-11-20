import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/app/utils/supabaseClient";

export async function GET(request: NextRequest) {

  console.log("get all products")
  const { data, error } = await supabase
    .from("productlist")
    .select("*")



  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  return NextResponse.json({ product: data });
}
