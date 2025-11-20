"use client"
import { useState } from "react"


const carddata = [

    {
        img: `st1.png`,
        name: `Strawberry`
    },
    {
        img: `tomato.png`,
        name: `Tomato`
    },
    {
        img: `mango.png`,
        name: `Mango`
    },
    {
        img: `graapes.png`,
        name: `Grapes`
    }
]

export default function Card() {


    const [bouncingKey, setBouncingKey] = useState(-1);



    function handleBounce(key: any) {
        setBouncingKey(key);
        setTimeout(() => setBouncingKey(-1), 3000)

    }

    return (
        <div className="flex items-center justify-center">

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 p-3 gap-5">
                {carddata.map((value, key) => (
                    <div key={key} className="bg-white overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 py-16 md:py-24 border-1 border-gray-200  focus-within:border-[#91ff77] ">
                        <div tabIndex={0}><img src={value.img} alt="value.img" onClick={() => handleBounce(key)}
                            className={`w-full h-36 object-cover flex items-center justify-center cursor-pointer ${bouncingKey === key ? 'animate-custom-bounce' : ''
                                }`} /></div>
                        <div className="flex items-center justify-center font-bold text-2xl">{value.name}</div>
                    </div>
                ))}
            </div>
        </div>

    )
}