"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

// Mock fish data
const fishData = [
  {
    id: 1,
    name: "Saumon Frais",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Saumon frais pêché en Norvège, riche en oméga-3.",
  },
  {
    id: 2,
    name: "Cabillaud",
    price: 10.50,
    image: "https://images.unsplash.com/photo-1582325862890-897339518672?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Cabillaud blanc et ferme, idéal pour les recettes légères.",
  },
  {
    id: 3,
    name: "Thon Rouge",
    price: 15.75,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Thon rouge de Méditerranée, parfait pour les sushis.",
  },
  {
    id: 4,
    name: "Daurade",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Daurade royale, délicieuse grillée ou au four.",
  },
  {
    id: 5,
    name: "Truite",
    price: 8.25,
    image: "https://images.unsplash.com/photo-1582325862890-897339518672?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Truite d'eau douce, idéale pour les plats simples et savoureux.",
  },
  {
    id: 6,
    name: "Sardines",
    price: 6.50,
    image: "https://images.unsplash.com/photo-1582325862890-897339518672?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Sardines fraîches, parfaites pour les grillades ou les conserves maison.",
  },
];

export default function FishPage() {
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-teal-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-blue-800">Nos Poissons Frais</h1>
          <Link
            href="/"
            className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
          >
            Retour à l'accueil
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {fishData.map((fish) => (
            <div
              key={fish.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={fish.image}
                  alt={fish.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="text-xl font-semibold text-blue-800 mb-2">{fish.name}</h2>
                <p className="text-gray-600 mb-2">{fish.description}</p>
                <p className="text-lg font-bold text-teal-600 mb-4">
                  {fish.price.toFixed(2)} € / kg
                </p>
                <button
                  onClick={() => addToCart(fish)}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}