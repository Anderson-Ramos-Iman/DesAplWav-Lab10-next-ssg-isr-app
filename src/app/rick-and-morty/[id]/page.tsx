import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBack, IoCalendar, IoFilm, IoLink } from "react-icons/io5";
import { Character, CharacterResponse } from "@/types/rickandmorty";

export const revalidate = 864000;

interface CharacterPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 },
  });

  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Error al cargar personaje");

  return res.json();
}

async function getStaticCharacterIds(): Promise<string[]> {
  const firstPage = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache",
  });

  if (!firstPage.ok) throw new Error("Error al generar rutas estaticas");

  const firstData: CharacterResponse = await firstPage.json();
  return firstData.results.map((character) => character.id.toString());
}

export async function generateStaticParams() {
  const ids = await getStaticCharacterIds();

  return ids.map((id) => ({
    id,
  }));
}

function getStatusColor(status: string) {
  if (status === "Alive") return "bg-green-500";
  if (status === "Dead") return "bg-red-500";
  return "bg-gray-500";
}

function getValue(value: string) {
  return value || "Sin informacion";
}

function getEpisodeName(url: string) {
  return `Episodio ${url.split("/").pop()}`;
}

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/rick-and-morty"
          className="inline-flex items-center gap-2 text-green-300 hover:text-yellow-300 transition mb-8"
        >
          <IoArrowBack size={20} />
          Volver a personajes
        </Link>

        <div className="bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-linear-to-r from-black via-slate-900 to-green-900 p-8">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <Image
                src={character.image}
                alt={character.name}
                width={300}
                height={300}
                className="w-64 h-64 rounded-xl object-cover shadow-2xl"
                priority={false} //configuración para cargar imágenes bajo demanda
              />

              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  <span
                    className={`${getStatusColor(character.status)} w-4 h-4 rounded-full`}
                  />
                  <span className="text-white font-semibold">
                    {character.status}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                  {character.name}
                </h1>
                <p className="text-green-200 text-xl mt-3">
                  #{character.id} - {character.species} - {character.gender}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section>
              <h2 className="text-2xl font-bold mb-5">Informacion general</h2>
              <div className="space-y-3 text-slate-700">
                <p>
                  <strong>ID:</strong> {character.id}
                </p>
                <p>
                  <strong>Nombre:</strong> {character.name}
                </p>
                <p>
                  <strong>Estado:</strong> {character.status}
                </p>
                <p>
                  <strong>Especie:</strong> {character.species}
                </p>
                <p>
                  <strong>Tipo:</strong> {getValue(character.type)}
                </p>
                <p>
                  <strong>Genero:</strong> {character.gender}
                </p>
                <p className="flex items-center gap-2">
                  <IoCalendar className="text-green-600" />
                  <strong>Creado:</strong>{" "}
                  {new Date(character.created).toLocaleDateString("es-PE")}
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-5">Ubicaciones</h2>
              <div className="space-y-5 text-slate-700">
                <div>
                  <h3 className="font-bold text-slate-900">Origen</h3>
                  <p>{character.origin.name}</p>
                  <p className="break-all text-sm text-slate-500">
                    {getValue(character.origin.url)}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">Ultima ubicacion</h3>
                  <p>{character.location.name}</p>
                  <p className="break-all text-sm text-slate-500">
                    {getValue(character.location.url)}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">URL del personaje</h3>
                  <p className="break-all text-sm text-slate-500">
                    <IoLink className="inline-block text-green-600" />{" "}
                    {character.url}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <section className="p-8 bg-slate-100">
            <h2 className="text-2xl font-bold mb-5 text-slate-900">
              <IoFilm className="inline-block text-green-600" /> Episodios (
              {character.episode.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {character.episode.map((episodeUrl) => (
                <a
                  key={episodeUrl}
                  href={episodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white rounded-lg px-4 py-3 text-slate-700 hover:text-green-700 hover:shadow transition break-all"
                >
                  <strong>{getEpisodeName(episodeUrl)}</strong>
                  <span className="block text-sm text-slate-500">
                    {episodeUrl}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
