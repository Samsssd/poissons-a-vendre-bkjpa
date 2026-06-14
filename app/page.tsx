import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-teal-50">
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-blue-800 mb-6">
          🐟 Poissonnerie en Ligne
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8">
          Découvrez une sélection de poissons frais et de qualité, livrés directement chez vous. Commandez en ligne et savourez la fraîcheur de la mer.
        </p>
        <Link
          href="/poissons"
          className="inline-block bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-3 px-8 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg"
        >
          Voir nos poissons
        </Link>
      </div>
    </div>
  );
}