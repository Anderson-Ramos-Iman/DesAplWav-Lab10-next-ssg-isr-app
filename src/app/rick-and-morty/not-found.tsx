import Link from "next/link";
import { IoArrowBack, IoPlanet } from "react-icons/io5";

export default function RickAndMortyNotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-3xl mx-auto bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-linear-to-r from-black to-green-900 p-8 text-center">
          <IoPlanet size={64} className="text-yellow-300 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white">
            Personaje no encontrado
          </h1>
          <p className="text-green-100 text-lg mt-3">
            Ese personaje se perdio en otra dimension.
          </p>
        </div>

        <div className="p-8 text-center">
          <p className="text-slate-600 mb-6">
            Vuelve a la lista principal para buscar otro personaje.
          </p>
          <Link
            href="/rick-and-morty"
            className="inline-flex items-center gap-2 bg-black hover:bg-green-900 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            <IoArrowBack size={20} />
            Volver a personajes
          </Link>
        </div>
      </div>
    </div>
  );
}
