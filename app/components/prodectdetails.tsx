"use client";

import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export default function ProductAdmin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        alert("Product deleted successfully!");
        setProducts(products.filter((p) => p.id !== id));
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  }

  if (loading)
    return <p className="text-center py-10 text-gray-500">Loading products...</p>;

  if (products.length === 0)
    return <p className="text-center py-10 text-gray-500">No products found.</p>;

  return (
    <div className="flex items-center justify-center flex-col py-5"> <p className="text-2xl font-bold">Featured Product</p>
      <div className=" p-6 md:p-10 grid  grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-2">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white overflow-hidden shadow-md rounded-xl  hover:shadow-xl transition-shadow duration-300  py-10 md:py-8 md:px-3.5 px-4 border-1 border-gray-200 focus-within:border-[#91ff77]"
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-36 object-cover rounded-lg mb-4"
              />
            ) : (
              <div className="w-full h-36 bg-gray-100 flex items-center justify-center rounded-lg mb-4 text-gray-400">
                No Image
              </div>
            )}

            <h2 className="text-xl font-semibold text-gray-800 uppercase line-clamp-2">{product.name}</h2>
            <p className="text-sm mt-1"><b className="text-black">{product.quantity} KG</b></p>

            <div className="flex justify-between items-center mt-4">
              <span className="text-lg font-bold ">
                <span className="text-green-500">₹</span> {product.price}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDelete(product.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


