

export default function Matter() {
    return (
        <div className="md:flex flex-row lg:justify-center lg:items-center lg:gap-8">
            <div className="top-3 ml-2 flex flex-col">
                <img src="logo.png" className="h-14 w-14 mb-2" />
                <div className="text-base lg:text-xl text-gray-500 font-light">
                    <p>Address: 60-49 Road 11378 India</p>
                    <p>Phone: +91 1234567891</p>
                    <p>Email: example@gmail.com</p>
                </div>
            </div>

            <div className="pt-4 ml-1 md:hidden">
                <h1 className="text-xl font-semibold p-1 ">INFORMATION</h1>
                <p className="text-base text-gray-500 mb-2">About Us, Checkout, Contact, Service</p>
                <h1 className="text-xl font-semibold p-1">MY ACCOUNT</h1>
                <p className="text-base text-gray-500 mb-2">My Account, Contact, Shop Cart, Track Order</p>
                <h1 className="text-xl font-semibold p-1">QUICK SHOP</h1>
                <p className="text-base text-gray-500 mb-2 font-extralight">Shipping & Returns, Contact, Secure Shopping, Affiliates</p>
            </div>

            {/* Desktop */}

            <div className="pt-4 ml-1 md:block hidden">
                <div className="flex gap-2.5 ml-1">
                    <div className="grid grid-rows-4">
                        <h1 className="text-xl font-semibold p-1 ">INFORMATION</h1>
                        <p className="text-base text-gray-500 mb-2">About Us</p>
                        <p className="text-base text-gray-500 mb-2">Checkout</p>
                        <p className="text-base text-gray-500 mb-2">Contact</p>
                        <p className="text-base text-gray-500 mb-2">Service</p>
                    </div>
                    <div className="grid grid-rows-4">
                        <h1 className="text-xl font-semibold p-1">MY ACCOUNT</h1>
                        <p className="text-base text-gray-500 mb-2">My Account</p>
                        <p className="text-base text-gray-500 mb-2">Contact</p>
                        <p className="text-base text-gray-500 mb-2">Shop Cart</p>
                        <p className="text-base text-gray-500 mb-2">Track Order</p>
                    </div>
                    <div className="grid grid-rows-4">
                        <h1 className="text-xl font-semibold p-1">QUICK SHOP</h1>
                        <p className="text-base text-gray-500 mb-2">Shipping & Returns </p>
                        <p className="text-base text-gray-500 mb-2"> Contact</p>
                        <p className="text-base text-gray-500 mb-2"> Secure Shopping</p>
                        <p className="text-base text-gray-500 mb-2">Affiliates</p>
                    </div>
                </div>
            </div>
        </div>
    )
}