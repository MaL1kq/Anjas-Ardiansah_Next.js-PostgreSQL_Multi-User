// src/app/dashboard/laptops/LaptopForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface LaptopFormProps {
  userId: string;
}

export default function LaptopForm({ userId }: LaptopFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [condition, setCondition] = useState("Baru");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/laptops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, price, condition, userId }),
      });

      if (res.ok) {
        setTitle("");
        setDescription("");
        setPrice(0);
        setCondition("Baru");
        router.refresh(); // Refresh halaman untuk menampilkan data baru
      } else {
        const data = await res.json();
        setError(data.message || "Gagal menambahkan laptop.");
      }
    } catch (error) {
      setError("Terjadi kesalahan.");
      console.error(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Tambah Laptop Baru</h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="title">Judul</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="description">Deskripsi</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            rows={3}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="price">Harga (Rp)</label>
          <input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-md"
            min="0"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="condition">Kondisi</label>
          <select
            id="condition"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="Baru">Baru</option>
            <option value="Bekas">Bekas</option>
          </select>
        </div>
        <button
          type="submit"
          className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600"
        >
          Tambah Laptop
        </button>
      </form>
    </div>
  );
}