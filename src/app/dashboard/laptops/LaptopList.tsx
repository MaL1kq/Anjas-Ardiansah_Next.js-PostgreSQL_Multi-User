// src/app/dashboard/laptops/LaptopList.tsx
"use client";

import { useRouter } from "next/navigation";

interface Laptop {
  id: string;
  title: string;
  description?: string;
  price: number;
  condition: string;
  createdAt: Date;
}

interface LaptopListProps {
  laptops: Laptop[];
  userId: string; // ID user saat ini untuk validasi
}

export default function LaptopList({ laptops, userId }: LaptopListProps) {
  const router = useRouter();

  const handleDelete = async (id: string, laptopUserId: string) => {
    // Validasi sederhana di sisi klien (opsional, server-side validation wajib)
    if (laptopUserId !== userId) {
      alert("Anda tidak memiliki izin untuk menghapus item ini.");
      return;
    }

    if (confirm("Apakah Anda yakin ingin menghapus laptop ini?")) {
      try {
        const res = await fetch(`/api/laptops/${id}`, {
          method: "DELETE",
        });

        if (res.ok) {
          router.refresh(); // Refresh halaman untuk menghapus dari tampilan
        } else {
          alert("Gagal menghapus laptop.");
        }
      } catch (error) {
        console.error("Deletion error:", error);
        alert("Terjadi kesalahan saat menghapus.");
      }
    }
  };

  if (laptops.length === 0) {
    return <p>Belum ada laptop yang dijual.</p>;
  }

  return (
    <div className="space-y-4">
      {laptops.map((laptop) => (
        <div key={laptop.id} className="bg-white p-4 rounded-lg shadow-sm border">
          <h3 className="font-medium text-lg">{laptop.title}</h3>
          <p>{laptop.description}</p>
          <p className="text-gray-600">Rp {laptop.price.toLocaleString()}</p>
          <p className="text-sm text-gray-500">Kondisi: {laptop.condition}</p>
          <p className="text-xs text-gray-400">Ditambahkan: {new Date(laptop.createdAt).toLocaleDateString()}</p>
          <div className="mt-2 flex space-x-2">
            {/* Tombol Edit bisa ditambahkan di sini */}
            <button
              onClick={() => handleDelete(laptop.id, userId)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}