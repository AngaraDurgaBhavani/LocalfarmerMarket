import Link from "next/link";

export default function Herosection() {
    return (
        <div>
            <div className="h-[450px] sm:h-[500px] bg-[#fff0de] w-full bg-[url('/leaves.png')] bg-no-repeat  bg-cover flex items-center justify-center">
                <div className=" flex flex-col  sm:items-start  sm:mx-20 items-center  justify-center"><h1 className="text-[#4CBB17]  text-2xl font-serif  sm:text-4xl">Freshness Delivered!</h1>
                    <p className="p-4  text-[#70798c] text-lg  font-serif">Local, seasonal vegetables, straight from our farm to your kitchen.</p>
                    <button className="p-3.5  px-6 rounded-full bg-amber-500 text-lg text-white  border-0 shadow-md hover:bg-[#722F37] cursor-pointer font-serif focus:outline-none  "> <Link href="/products">Shop Now</Link></button>
                </div>
                <div><img src="veg3.png" className="hidden sm:block sm:min-h-96   object-contain sm:gap-3   transform transition-transform duration-1000   hover:-translate-y-1 hover:-tranlate-x-1 " /></div>
            </div>
        </div>
    )
}


