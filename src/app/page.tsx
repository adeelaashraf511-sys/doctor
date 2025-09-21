"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Hero Section */}
      <section className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-12 mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Professional Websites</span>
        </h1>
        <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
          Powered by <span className="font-semibold">Next.js 15</span> and <span className="font-semibold">TailwindCSS</span>.  
          Simple, fast, and modern web applications for everyone.
        </p>
        <a
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Get Started
        </a>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition">
          <h2 className="text-xl font-bold text-blue-600 mb-2">⚡ Fast</h2>
          <p className="text-gray-600">Built with performance and optimization in mind.</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition">
          <h2 className="text-xl font-bold text-green-600 mb-2">📱 Responsive</h2>
          <p className="text-gray-600">Looks great on desktops, tablets, and mobiles.</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition">
          <h2 className="text-xl font-bold text-purple-600 mb-2">🎨 Modern</h2>
          <p className="text-gray-600">Clean UI with gradients, shadows, and smooth interactions.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
