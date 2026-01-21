// src/app/dashboard/page.tsx
import getServerSession from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    // Harusnya tidak sampai sini karena middleware sudah menangani
    redirect("/auth/login");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Selamat datang, {session.user?.name || session.user?.email}!</p>
      <p>Role Anda: {session.user?.role}</p>

      {/* Tautan ke halaman CRUD Laptop */}
      <div className="mt-4">
        <a href="/dashboard/laptops" className="text-blue-500 hover:underline">
          Kelola Laptop
        </a>
      </div>
    </div>
  );
}