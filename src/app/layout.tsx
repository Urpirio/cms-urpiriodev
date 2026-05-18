import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Admin Panel - UrpirioDev",
  description: "CMS for UrpirioDev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="flex h-screen bg-gray-100">
          <aside className="w-64 bg-white p-6 shadow-md flex flex-col gap-4">
            <h1 className="text-xl font-bold mb-4">Urpirio CMS</h1>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="p-2 hover:bg-gray-100 rounded">Dashboard</Link>
              <Link href="/proyectos" className="p-2 hover:bg-gray-100 rounded">Proyectos</Link>
              <Link href="/servicios" className="p-2 hover:bg-gray-100 rounded">Servicios</Link>
              <Link href="/perfil" className="p-2 hover:bg-gray-100 rounded">Perfil</Link>
            </nav>
          </aside>
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
