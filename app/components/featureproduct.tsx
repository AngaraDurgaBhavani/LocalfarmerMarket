"use client"

const product = [
    {
        img: `lemon1.png`,
        name: `Lemon`,
        price: `100`
    },
    {
        img: `carrot.png`,
        name: `Carrot`,
        price: `30`
    },
    {
        img: `orange.png`,
        name: `Organe`,
        price: `200`
    },
    {
        img: `apple.png`,
        name: `Apple`,
        price: `40`
    },
    {
        img: `greenleave.png`,
        name: `Salad Green`,
        price: `100`
    },
    {
        img: `kiwi.png`,
        name: `Kiwi Fruit`,
        price: `50`
    },
    {
        img: `mango.png`,
        name: `Mango`,
        price: `100`
    },
    {
        img: `graapes.png`,
        name: `Grapes`,
        price: `65`
    }
]

export default function FeatureProducts() {
    return (

        <div>
            <div className="text-4xl py-10 flex items-center justify-center"> Featured Product</div>
            <div className="flex items-center justify-center">
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 p-3 gap-5">
                    {product.map((value, key) => (
                        <div key={key} className="bg-white overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 py-14 md:py-20 border-1 border-gray-200  focus-within:border-[#91ff77] active:animate-scale-expand ">
                            <div tabIndex={0}><img src={value.img} alt="value.img"
                                className="w-full h-36 object-cover flex items-center justify-center cursor-pointer active:scale-110 mb-2" /></div>
                            <div className="flex items-center justify-center font-bold text-2xl py-1.5">{value.name}</div>
                            <div className="flex items-center justify-center font-bold text-2xl py-1.5"> ₹ {value.price}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    )
}