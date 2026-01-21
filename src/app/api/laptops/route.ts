// src/app/api/laptops/route.ts (POST untuk Create, GET untuk Read Semua - opsional untuk user tertentu)
import { NextResponse } from "next/server";
import getServerSession from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !(session as any).user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title, description, price, condition, userId } = await request.json();

    // Validasi server-side bahwa userId cocok dengan session
    if (userId !== (session as any).user?.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const laptop = await prisma.laptop.create({
      data: {
        title,
        description,
        price,
        condition,
        userId, // Hubungkan ke user yang login
      },
    });

    return NextResponse.json(laptop, { status: 201 });
  } catch (error) {
    console.error("Create laptop error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

// GET untuk semua laptop (contoh, bisa dipindahkan ke halaman publik nanti)
export async function GET(request: Request) {
  // Contoh: Ambil semua laptop untuk ditampilkan di halaman publik
  // Tidak memerlukan session untuk read
  try {
    const laptops = await prisma.laptop.findMany({
      include: {
        user: { select: { name: true } } // Sertakan nama penjual
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(laptops);
  } catch (error) {
    console.error("Fetch laptops error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}