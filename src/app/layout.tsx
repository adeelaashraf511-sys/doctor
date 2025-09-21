import "./globals.css";
import React, { ReactNode } from "react";

export const metadata = {
  title: "Professional Next.js Website",
  description: "A clean and professional website using Next.js 15 + TailwindCSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md sticky top-0 z-50">
          <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            ProSite
          </h1>
          <div className="space-x-8 font-medium">
            <a href="/" className="hover:text-blue-600 transition">Home</a>
            <a href="/about" className="hover:text-blue-600 transition">About</a>
            <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
          </div>
        </nav>
        <main className="px-6 md:px-12 py-10">{children}</main>
        <footer className="text-center py-6 text-gray-500 border-t mt-10">
          © {new Date().getFullYear()} ProSite. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
