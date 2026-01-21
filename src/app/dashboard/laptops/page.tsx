// src/app/dashboard/laptops/page.tsx
import getServerSession from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import LaptopForm from "./LaptopForm"; // Komponen form (buat nanti)
import LaptopList from "./LaptopList"; // Komponen list (buat nanti)

export default async function LaptopsPage() {
  const session = await getServerSession(authOptions);

  if (!session || !(session as any).user) {
    redirect("/auth/login");
  }

  const laptops = await prisma.laptop.findMany({
    where: { userId: (session as any).user?.id }, // Hanya tampilkan laptop milik user saat ini
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Daftar Laptop Saya</h1>

      <LaptopForm userId={session.user!.id} />

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Laptop yang Dijual</h2>
        <LaptopList laptops={laptops} userId={session.user!.id} />
      </div>
    </div>
  );
}