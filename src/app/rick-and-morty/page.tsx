import Image from "next/image";
import Link from "next/link";
import { IoPlanet, IoSearch } from "react-icons/io5";
import { CharacterResponse } from "@/types/rickandmorty";
import CharacterSearch from "./components/CharacterSearch";

export const revalidate = 864000;

async function getCharacters(): Promise<CharacterResponse> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    next: { revalidate: 864000 },
  });

  if (!res.ok) throw new Error("Error al cargar personajes");

  return res.json();
}

function getStatusColor(status: string) {
  if (status === "Alive") return "bg-green-500";
  if (status === "Dead") return "bg-red-500";
  return "bg-gray-500";
}

export default async function RickAndMortyPage() {
  const data = await getCharacters();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="bg-linear-to-br from-black via-slate-950 to-green-950 px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-block text-sm text-green-300 hover:text-yellow-300 transition mb-8"
          >
            Volver al inicio
          </Link>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
                <IoPlanet size={46} className="inline-block text-green-300" />{" "}
                Rick and Morty
              </h1>
              <p className="text-slate-300 mt-3 max-w-2xl">
                Personajes cargados desde la API oficial usando App Router,
                rutas estaticas y componentes de servidor.
              </p>
            </div>

            <div className="bg-white text-slate-900 rounded-xl px-5 py-4 shadow-lg">
              <p className="text-sm text-slate-500">Total en la API</p>
              <p className="text-3xl font-bold">{data.info.count}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Personajes destacados (SSG)</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.results.map((character) => (
              <Link
                key={character.id}
                href={`/rick-and-morty/${character.id}`}
                className="transform transition hover:scale-105"
              >
                <div className="bg-white text-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl">
                  <Image
                    src={character.image}
                    alt={character.name}
                    width={300}
                    height={300}
                    loading="lazy"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`${getStatusColor(character.status)} w-3 h-3 rounded-full`}
                      />
                      <span className="text-sm font-semibold">
                        {character.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold">{character.name}</h3>
                    <p className="text-slate-500 mt-2">
                      {character.species} - {character.gender}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 pb-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">
            <IoSearch size={32} className="inline-block text-green-300" />{" "}
            Busqueda en tiempo real (CSR)
          </h2>
          <p className="text-slate-300 mb-8">
            Filtra personajes por nombre, estado, tipo o genero desde el
            navegador.
          </p>
          <CharacterSearch />
        </div>
      </section>
    </main>
  );
}
