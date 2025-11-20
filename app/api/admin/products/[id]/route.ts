import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/app/utils/supabaseClient";


export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {

  const { id } = await params;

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
  return NextResponse.json({ message: "success" }, { status: 200 })
}


