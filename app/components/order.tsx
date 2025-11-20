'use client';

import { useState } from 'react';

interface OrderFormProps {
  productId: string;
}

export default function OrderForm({ productId }: OrderFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!formData.name || !formData.email) {
      setMessage('Please fill in your name and email.');
      setLoading(false);
      return;
    }
    const token = localStorage.getItem("token");
    console.log(token)

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          credentials: 'include',
        },
        body: JSON.stringify({ name: formData.name, email: formData.email, productId }),
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || 'Failed to place order.');
      } else {
        setMessage('Order placed successfully! Please check your email.');
        setFormData({ name: '', email: '' });
      }
    } catch (error) {
      console.error('Order submission error:', error);
      setMessage('An unexpected error occurred.');
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded mt-6">
      <h3 className="text-lg font-semibold mb-4">Place Your Order</h3>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleInputChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleInputChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className={`w-full p-2 rounded text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-300 hover:bg-orange-500'
          }`}
      >
        {loading ? 'Placing order...' : 'Place Order'}
      </button>
      {message && <p className="mt-3 text-center">{message}</p>}
    </form>
  );
}

