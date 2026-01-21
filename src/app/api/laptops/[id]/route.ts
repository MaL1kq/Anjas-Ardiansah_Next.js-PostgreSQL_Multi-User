// src/app/api/laptops/[id]/route.ts (PUT untuk Update, DELETE untuk Delete)
import { NextResponse } from "next/server";
import getServerSession from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

// DELETE
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session || !(session as any).user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const laptopId = params.id;

  try {
    const laptop = await prisma.laptop.findUnique({
      where: { id: laptopId },
    });

    if (!laptop) {
      return NextResponse.json({ message: "Laptop not found" }, { status: 404 });
    }

    // Validasi bahwa user yang login adalah pemilik laptop
    if (laptop.userId !== (session as any).user?.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    await prisma.laptop.delete({
      where: { id: laptopId },
    });

    return NextResponse.json({ message: "Laptop deleted successfully" });
  } catch (error) {
    console.error("Delete laptop error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

// PUT (Contoh untuk Update)
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const laptopId = params.id;
  const { title, description, price, condition } = await request.json();

  try {
    const laptop = await prisma.laptop.findUnique({
      where: { id: laptopId },
    });

    if (!laptop) {
      return NextResponse.json({ message: "Laptop not found" }, { status: 404 });
    }

    if (laptop.userId !== session.user?.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const updatedLaptop = await prisma.laptop.update({
      where: { id: laptopId },
      data: {
        title,
        description,
        price,
        condition,
      },
    });

    return NextResponse.json(updatedLaptop);
  } catch (error) {
    console.error("Update laptop error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}