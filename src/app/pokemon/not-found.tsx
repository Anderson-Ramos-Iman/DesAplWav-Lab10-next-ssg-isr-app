import Link from "next/link";
import { IoArrowBack, IoSearchCircle } from "react-icons/io5";

export default function PokemonNotFound() {
  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-linear-to-r from-black to-purple-900 p-8 text-center">
          <IoSearchCircle size={64} className="text-yellow-300 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white">
            Pokemon no encontrado
          </h1>
          <p className="text-white text-lg mt-3">
            Ese Pokemon escapo o no existe en este Pokedex.
          </p>
        </div>

        <div className="p-8 text-center">
          <p className="text-gray-700 mb-6">
            Vuelve a la lista principal para elegir otro Pokemon.
          </p>
          <Link
            href="/pokemon"
            className="inline-flex items-center gap-2 bg-black hover:bg-purple-900 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            <IoArrowBack size={20} />
            Volver al Pokedex
          </Link>
        </div>
      </div>
    </div>
  );
}
