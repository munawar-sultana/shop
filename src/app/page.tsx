"use client";

import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen font-sans text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b">
        <h1 className="text-xl font-bold">Tuck Shop</h1>
        <nav className="space-x-4">
          <a href="#menu" className="hover:underline">Menu</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 px-6 py-10">
        {/* tuck-shop.jpg کو public/ فولڈر میں رکھیں */}
        <img
          src="/tuck-shop.jpg"
          alt="Tuck Shop"
          className="w-full md:w-1/2 rounded-lg shadow object-cover"
        />

        <div className="md:w-1/2 max-w-xl">
          <h2 className="text-3xl font-bold">Welcome to Our Tuck Shop</h2>
          <p className="mt-3 text-gray-600">
            Fresh snacks, cold drinks and more — always ready for you!
          </p>
          <button className="mt-6 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
            Order Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-6 text-center border-t">
        <p>Need help? Email <a className="underline" href="mailto:info@tuckshop.com">info@tuckshop.com</a></p>
        <p className="mt-2">© {new Date().getFullYear()} Tuck Shop</p>
      </footer>
    </main>
  );
};

export default HomePage;
