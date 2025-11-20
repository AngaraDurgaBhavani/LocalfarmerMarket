
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/app/utils/supabaseClient";

export async function DELETE(request: NextRequest) {

  const url = new URL(request.url);
  const id = url.pathname.split("/").pop(); 

  if (!id) {
    return NextResponse.json({ error: "Product ID is missing" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("productlist")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  if (!data || data.length === 0) {
    return NextResponse.json({ error: "No product deleted" }, { status: 403 });
  }

  return NextResponse.json({ message: "success" }, { status: 200 });
}
