 
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/app/utils/supabaseadminclient";
import { supabase } from "@/app/utils/supabaseClient";

const ALLOWED_IMG_TYPES = [
  "image/png", "image/jpeg", "image/jpg", "image/webp",
];

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const name = formData.get("name") as string;
  const price = formData.get("price") as string;
  const quantity = formData.get("quantity") as string;
  const imageFile = formData.get("image") as File;

  if (!name || !price || !imageFile || !quantity) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

const priceNum = Number(price);
const quantityNum = Number(quantity);

if (isNaN(priceNum) || isNaN(quantityNum)) {
  return NextResponse.json({ error: "Price and quantity must be valid numbers." }, { status: 400 });
}


  if (!ALLOWED_IMG_TYPES.includes(imageFile.type)) {
    return NextResponse.json({ error: "This file type is not supported." }, { status: 400 });
  }


  const filePath = `productlist/${Date.now()}-${imageFile.name}`;


  const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
    .from("productlist") 
    .upload(filePath, imageFile, {
      contentType: imageFile.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: "Image upload failed." }, { status: 500 });
  }

  const { data: { publicUrl } } = supabaseAdmin.storage.from("productlist").getPublicUrl(filePath);


  const { data: productData, error: dbError } = await supabaseAdmin
    .from("productlist")  
    .insert([{ name, price : priceNum ,quantity : quantityNum, image: publicUrl }])
    .select()
    .single();

 

  return NextResponse.json({
    message: "Product created successfully",
    product: productData
  });
}

export async function GET(request: NextRequest) {

        console.log("get all products")
  const { data, error } = await supabase
    .from("productlist")
    .select("*")
   
    

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  return NextResponse.json({ products: data });
}