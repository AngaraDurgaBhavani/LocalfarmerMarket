"use client"

export default function Imgbounce() {
    return (
        <div className="flex flex-col md:flex-row mt-11 ">
            <div className="bg-[#fff0de] bg-[url('/leaves.png')] w-full max-w-3xl h-80 flex flex-col items-center justify-center"><img src="orangeslice.png" className=" animate-bounce  h-50" />
                <button className="bg-green-500 px-3 py-2 rounded-full text-white font-bold hover:bg-green-400">SHOP NOW</button>
            </div>
            <div className="bg-[#d9f0d8] w-full max-w-4xl bg-[url('/leaves.png')] h-80 flex flex-col items-center justify-center"><img src="vegtablebask.png" className="animate-bounce h-44 mb-1" />
                <button className="bg-green-500 px-3 py-2 rounded-full text-white font-bold hover:bg-green-400">SHOP NOW</button></div>
            <div className="bg-[#F6CFFC] w-full max-w-3xl bg-[url('/leaves.png')] h-80 flex flex-col items-center justify-center"><img src="lemonba.png" className="animate-bounce h-48" />
                <button className="bg-green-500 px-3 py-2 rounded-full text-white font-bold hover:bg-green-400">SHOP NOW</button></div>
        </div>
    )
}