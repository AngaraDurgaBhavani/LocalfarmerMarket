
"use client";
import { HeartPulse, ShoppingBag, Factory, Sprout } from "lucide-react";

export default function Deal() {
  return (
    <section className="text-center py-10 px-5">

      <h2 className="text-2xl font-semibold text-gray-800">
        Deal Of The Week
      </h2>
      <div className="w-16 h-[2px] bg-[#4CBB17] mx-auto mt-2 mb-10"></div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-3xl mx-auto">

        <div className="flex items-center justify-center space-x-4">
          <div className="bg-[#eaf5e1] p-4 rounded-full">
            <HeartPulse className="text-[#4CBB17] w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-800 text-xl">Eat Healthier</h3>
            <p className="text-gray-500 text-sm">
              Modi tempora incidunt ut labore dolore magnam aliquam
            </p>
          </div>
        </div>


        <div className="flex items-center justify-center space-x-4">
          <div className="bg-[#eaf5e1] p-4 rounded-full">
            <Sprout className="text-[#4CBB17] w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-800 text-xl">
              Fresh And Clean Products
            </h3>
            <p className="text-gray-500 text-sm">
              Modi tempora incidunt ut labore dolore magnam aliquam
            </p>
          </div>
        </div>



        <div className="flex items-center justify-center space-x-4">
          <div className="bg-[#eaf5e1] p-4 rounded-full">
            <ShoppingBag className="text-[#4CBB17] w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-800 text-xl">We Have Brands</h3>
            <p className="text-gray-500 text-sm">
              Modi tempora incidunt ut labore dolore magnam aliquam
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <div className="bg-[#eaf5e1] p-4 rounded-full">
            <Factory className="text-[#4CBB17] w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-800 text-xl">Modern Process</h3>
            <p className="text-gray-500 text-sm">
              Modi tempora incidunt ut labore dolore magnam aliquam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
