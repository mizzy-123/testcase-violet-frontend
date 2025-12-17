// app/middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  // Fungsi `middleware` ini akan dieksekusi
  // setelah `authorized` callback selesai.
  async function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    const redirectTo = (path: string) =>
      NextResponse.redirect(new URL(path, req.url));

    // --- Definisikan Rute Anda ---

    // Rute yang HANYA bisa diakses saat BELUM login (Guest)
    // Sesuai permintaan Anda: /login dan /signup (signup)
    const guestRoutes = ["/login", "/signup"];

    // Rute yang HANYA bisa diakses saat SUDAH login (Protected)
    // Sesuai permintaan Anda: /
    // (Anda bisa tambahkan rute lain di sini, cth: "/dashboard", "/profile")
    const protectedRoutes = ["/"];

    // --- Logika Redirect ---

    // 1. Jika user SUDAH login (ada token)
    if (token) {
      // dan dia mencoba mengakses halaman guest (/login atau /register)
      if (guestRoutes.includes(pathname)) {
        // Redirect dia ke halaman utama (/)
        return redirectTo("/");
      }
    }

    // 2. Jika user BELUM login (tidak ada token)
    if (!token) {
      // dan dia mencoba mengakses halaman yang dilindungi (/)
      if (protectedRoutes.includes(pathname)) {
        // Redirect dia ke halaman /login
        return redirectTo("/login");
      }
    }

    // 3. Jika tidak ada kondisi di atas, biarkan request berlanjut
    // (Contoh: user belum login akses /login, atau user sudah login akses /)
    return NextResponse.next();
  },
  {
    callbacks: {
      // Selalu return true di sini.
      // Ini memberitahu `withAuth` untuk *selalu* menjalankan
      // fungsi `middleware` di atas pada setiap request.
      // Logika proteksi kita tangani manual di dalam `middleware`.
      async authorized() {
        return true;
      },
    },
  }
);

// OPSIONAL: Gunakan matcher untuk efisiensi
// Ini mencegah middleware berjalan pada file statis, gambar, atau API routes.
export const config = {
  matcher: [
    /*
     * Cocokkan semua request kecuali yang dimulai dengan:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
