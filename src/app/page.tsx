import Link from "next/link";
import { IoGameController, IoPlanet } from "react-icons/io5";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-green-300 font-semibold mb-3">Next.js App Router</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            Practicas con APIs externas
          </h1>
          <p className="text-slate-300 mt-4 max-w-2xl">
            Explora las secciones implementadas con SSG, ISR, CSR, rutas
            dinamicas, manejadores de error y paginas not found.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/pokemon"
            className="bg-white text-slate-900 rounded-xl p-8 shadow-lg transition hover:scale-105 hover:shadow-2xl"
          >
            <IoGameController size={44} className="text-purple-700 mb-5" />
            <h2 className="text-2xl font-bold">Pokedex</h2>
            <p className="text-slate-600 mt-3">
              Seccion existente con listado, detalle, ISR, error handler y not
              found handler.
            </p>
          </Link>

          <Link
            href="/rick-and-morty"
            className="bg-white text-slate-900 rounded-xl p-8 shadow-lg transition hover:scale-105 hover:shadow-2xl"
          >
            <IoPlanet size={44} className="text-green-700 mb-5" />
            <h2 className="text-2xl font-bold">Rick and Morty</h2>
            <p className="text-slate-600 mt-3">
              Nueva seccion con personajes, busqueda CSR, SSG e ISR usando la
              API oficial.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
