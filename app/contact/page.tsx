import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-teal-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-blue-800">Contactez-nous</h1>
          <Link
            href="/"
            className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
          >
            Retour à l'accueil
          </Link>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-700 hover:to-teal-600 transition-all"
              >
                Envoyer le message
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Vous pouvez également nous contacter par téléphone ou email :
            </p>
            <p className="text-blue-800 font-semibold">
              📞 +33 1 23 45 67 89 | ✉️ contact@poissonnerie.fr
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}