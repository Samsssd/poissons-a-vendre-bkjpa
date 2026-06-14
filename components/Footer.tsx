"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-lg mb-2">
          &copy; {new Date().getFullYear()} Poissonnerie en Ligne. Tous droits réservés.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            href="/contact"
            className="hover:text-gray-200 transition-colors"
          >
            Contactez-nous
          </Link>
        </div>
      </div>
    </footer>
  );
}
