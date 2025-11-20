'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdminProductAdd() {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: '',
    imageFile: null as File | null,
  });
  const [errormsg, setErrormsg] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function onhandleInput(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({ ...formData, imageFile: e.target.files[0] });
    }
  }

  async function OnSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage('');
    setLoading(true);


    if (
      !formData.name ||
      !formData.price ||
      !formData.quantity ||
      !formData.imageFile
    ) {
      setErrormsg('All fields are required.');
      setLoading(false);
      return;
    }

    if (isNaN(Number(formData.price)) || isNaN(Number(formData.quantity))) {
      setErrormsg('Price and quantity must be valid numbers.');
      setLoading(false);
      return;
    }

    const allowedTypes = [
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/webp',
    ];

    if (!allowedTypes.includes(formData.imageFile.type)) {
      setErrormsg('Unsupported image type.');
      setLoading(false);
      return;
    }

    const body = new FormData();
    body.append('name', formData.name);
    body.append('price', formData.price);
    body.append('quantity', formData.quantity);
    body.append('image', formData.imageFile);

    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        body,
      });
      const data = await response.json();

      if (!response.ok) {
        setErrormsg(data.error || 'Upload failed');
      } else {
        setMessage('Product uploaded successfully!');
        setFormData({ name: '', price: '', quantity: '', imageFile: null });
      }
    } catch (error) {
      console.error(error);
      setErrormsg('An unexpected error occurred');
    }

    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto p-16  bg-gray-100 rounded shadow mt-36 border-2 border-green-300">
      <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
      <form onSubmit={OnSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={onhandleInput}
          className="w-full border border-gray-300 rounded p-2 "
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={onhandleInput}
          className="w-full border border-gray-300 rounded p-2"
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={onhandleInput}
          className="w-full border border-gray-300 rounded p-2"
          required
        />
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          onChange={handleFileChange}
          className="w-full"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white ${loading ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
            }`}
        >
          {loading ? 'Uploading...' : 'Upload Product'}
        </button>
        {message && <p className="mt-2 text-center">{message}</p>}
        {errormsg && <p className='mt-2 text-center'>{errormsg}</p>}
        <Link href="/#"><u>Home</u></Link>
      </form>
    </div>
  );
}
