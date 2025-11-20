"use client";
import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isOrdering, setIsOrdering] = useState(false);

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

  async function handleOrder(product: Product) {
    setSelectedProduct(product);
  }

  async function confirmOrder() {
    if (!name || !email || !selectedProduct) {
      alert("Please enter your name and email.");
      return;
    }

    try {
      setIsOrdering(true);


      const res = await fetch("/api/order", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",


        },
        body: JSON.stringify({
          name,
          email,
          productId: selectedProduct.id,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Order placed successfully! Check your email for confirmation.");
        setName("");
        setEmail("");
        setSelectedProduct(null);
      } else {
        alert((data.message || "Failed to place order."));
      }
    } catch (err) {
      console.error("Order failed:", err);
      alert("Something went wrong while placing your order.");
    } finally {
      setIsOrdering(false);
    }
  }

  if (loading)
    return (
      <p className="text-center py-10 text-gray-500">Loading products...</p>
    );

  if (products.length === 0)
    return (
      <p className="text-center py-10 text-gray-500">No products found.</p>
    );

  return (
    <div className="flex items-center justify-center flex-col"> <p className="py-5 text-2xl font-bold">Featured Products</p>
      <div className=" p-4 md:p-10 grid gap-4 grid-cols-2  md:gap-9 sm:grid-cols-3 lg:grid-cols-4 md:grid-cols-2 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white overflow-hidden shadow-md rounded-xl  hover:shadow-xl transition-shadow duration-300  py-10 md:py-8 md:px-3.5 px-4 border-1 border-gray-200 focus-within:border-[#91ff77] "
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-36 object-cover rounded-lg mb-2"
              />
            ) : (
              <div className="w-full h-36 bg-gray-100 flex items-center justify-center rounded-lg mb-4 text-gray-400">
                No Image
              </div>
            )}

            <h2 className="text-xl font-semibold text-gray-800 uppercase line-clamp-2">
              {product.name}
            </h2>
            <p className="text-sm mt-1">
              <b className="text-black">{product.quantity} KG</b>
            </p>

            <div className="flex justify-between items-center mt-4">
              <span className="text-lg font-bold ">
                <span className="text-green-500">₹</span> {product.price}
              </span>
              <button
                onClick={() => handleOrder(product)}
                className="bg-orange-400 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Order
              </button>
            </div>
          </div>
        ))}


        {selectedProduct && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-2 text-center">
                Order: {selectedProduct.name}
              </h2>
              <p className="text-center mb-4 text-gray-600">
                Price: ₹{selectedProduct.price}
              </p>

              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmOrder}
                  disabled={isOrdering}
                  className={`px-4 py-2 rounded-lg text-white ${isOrdering
                    ? "bg-orange-300 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-400"
                    }`}
                >
                  {isOrdering ? "Placing..." : "Confirm Order"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
