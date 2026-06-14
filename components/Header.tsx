"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { items } = useCart();
  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <Link href="/" className="hover:text-gray-200 transition-colors">
            🐟 Poissonnerie en Ligne
          </Link>
        </div>
        <nav className="flex space-x-6">
          <Link
            href="/"
            className="hover:text-gray-200 transition-colors flex items-center"
          >
            Accueil
          </Link>
          <Link
            href="/poissons"
            className="hover:text-gray-200 transition-colors flex items-center"
          >
            Poissons
          </Link>
          <Link
            href="/panier"
            className="hover:text-gray-200 transition-colors flex items-center"
          >
            Panier
            {cartItemCount > 0 && (
              <span className="ml-1 bg-white text-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cartItemCount}
              </span>
            )}
          </Link>
          <Link
            href="/contact"
            className="hover:text-gray-200 transition-colors flex items-center"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
