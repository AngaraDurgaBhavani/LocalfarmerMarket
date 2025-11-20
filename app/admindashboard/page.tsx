'use client'

import { useRouter } from "next/navigation";
import ProductAdmin from "../components/prodectdetails";
import Link from "next/link";

export default function Admindashboard() {

    const router = useRouter();
    function productShow() {
        router.push('/adminproductadd')
    }

    return (
        <div className="bg-[#dfe6e9] min-h-screen">
            <h1 className="text-xl p-14 text-black"> Welcome Admin !</h1>
            <div className="flex justify-center">  <button onClick={productShow} className="border-2 border-white text-white bg-orange-500 cursor-pointer p-2 rounded-xl text-xl">Add Product</button></div>
            <div className="flex justify-center items-center py-10 text-2xl underline"><Link href="/home">Home</Link></div>
            <ProductAdmin />
        </div>
    )
}