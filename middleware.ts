// middleware.ts (di root proyek)
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  // Token verifikasi hanya bekerja di server side
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  const isAuthenticated = !!token;

  // Daftar path yang memerlukan otentikasi
  const protectedPaths = [
    '/dashboard',
    // Tambahkan path lain yang perlu login
  ];

  // Cek apakah path saat ini adalah path yang dilindungi
  const isProtectedRoute = protectedPaths.some(path => request.nextUrl.pathname.startsWith(path));

  if (isProtectedRoute) {
    if (!isAuthenticated) {
      // Redirect ke halaman login jika tidak otentikasi
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('callbackUrl', request.nextUrl.href); // Opsional: kembali ke halaman sebelumnya
      return NextResponse.redirect(loginUrl);
    }
    // Jika otentikasi, lanjutkan ke halaman yang diminta
    return NextResponse.next();
  }

  // Jika bukan path yang dilindungi, izinkan akses
  return NextResponse.next();
}

// Tentukan path mana yang akan diintercept oleh middleware
export const config = {
  matcher: [
    /*
     * Tidak cocokkan jalur internal Next.js
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
    // Cocokkan semua jalur yang dimulai dengan /dashboard
    '/dashboard/:path*',
    // Tambahkan jalur lain yang perlu proteksi di sini
  ],
};