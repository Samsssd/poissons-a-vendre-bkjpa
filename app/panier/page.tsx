"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, clearCart, getTotal } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-teal-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-blue-800">Votre Panier</h1>
          <Link
            href="/poissons"
            className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
          >
            Continuer vos achats
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-4">Votre panier est vide.</p>
            <Link
              href="/poissons"
              className="inline-block bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
            >
              Voir nos poissons
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border-b border-gray-200"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h2 className="text-lg font-semibold text-blue-800">{item.name}</h2>
                      <p className="text-gray-600">
                        {item.price.toFixed(2)} € / kg × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <p className="font-bold text-teal-600">
                      {(item.price * item.quantity).toFixed(2)} €
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between items-center">
              <p className="text-xl font-bold text-blue-800">
                Total : {getTotal().toFixed(2)} €
              </p>
              <button
                onClick={clearCart}
                className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-all"
              >
                Vider le panier
              </button>
            </div>

            <div className="mt-6 text-right">
              <Link
                href="/"
                className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}