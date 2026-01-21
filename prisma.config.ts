// prisma.config.ts
import "dotenv/config"; // Tambahkan baris ini di awal file
import { defineConfig } from "@prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma", // Lokasi file schema.prisma Anda
  datasource: {
    url: process.env.DATABASE_URL, // Ambil URL dari variabel lingkungan
  },
});