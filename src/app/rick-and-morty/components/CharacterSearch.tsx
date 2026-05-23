"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { Character, CharacterResponse } from "@/types/rickandmorty";

const API_URL = "https://rickandmortyapi.com/api/character";

function getStatusColor(status: string) {
  if (status === "Alive") return "bg-green-500";
  if (status === "Dead") return "bg-red-500";
  return "bg-gray-500";
}

function buildSearchUrl(name: string, status: string, type: string, gender: string) {
  const params = new URLSearchParams();

  if (name.trim()) params.set("name", name.trim());
  if (status) params.set("status", status);
  if (type.trim()) params.set("type", type.trim());
  if (gender) params.set("gender", gender);

  const query = params.toString();

  return query ? `${API_URL}/?${query}` : API_URL;
}

export default function CharacterSearch() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [gender, setGender] = useState("");
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const searchUrl = buildSearchUrl(name, status, type, gender);

    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError("");

      try {
        const res = await fetch(searchUrl, {
          signal: controller.signal,
        });

        if (res.status === 404) {
          setCharacters([]);
          setError("No se encontraron personajes con esos filtros.");
          return;
        }

        if (!res.ok) throw new Error("Error al buscar personajes");

        const data: CharacterResponse = await res.json();
        setCharacters(data.results);
      } catch (searchError) {
        if (searchError instanceof Error && searchError.name === "AbortError") {
          return;
        }

        setCharacters([]);
        setError("No se pudo completar la busqueda.");
      } finally {
        setIsLoading(false);
      }
    }, 350);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [name, status, type, gender]);

  return (
    <div className="bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-slate-100">
        <label className="block">
          <span className="text-sm font-semibold text-slate-600">Nombre</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="rick, morty..."
            className="w-full mt-2 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-600">Estado</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full mt-2 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
          >
            <option value="">Todos</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-600">Tipo</span>
          <input
            type="text"
            value={type}
            onChange={(event) => setType(event.target.value)}
            placeholder="clone, parasite..."
            className="w-full mt-2 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-600">Genero</span>
          <select
            value={gender}
            onChange={(event) => setGender(event.target.value)}
            className="w-full mt-2 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
          >
            <option value="">Todos</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
      </div>

      <div className="p-6">
        {isLoading && (
          <p className="text-center text-slate-500 py-8">
            <IoSearch size={24} className="inline-block animate-pulse" />{" "}
            Buscando personajes...
          </p>
        )}

        {!isLoading && error && (
          <p className="text-center text-slate-500 py-8">{error}</p>
        )}

        {!isLoading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {characters.map((character) => (
              <Link
                key={character.id}
                href={`/rick-and-morty/${character.id}`}
                className="transform transition hover:scale-105"
              >
                <div className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg">
                  <Image
                    src={character.image}
                    alt={character.name}
                    width={300}
                    height={300}
                    loading="lazy"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`${getStatusColor(character.status)} w-3 h-3 rounded-full`}
                      />
                      <span className="text-sm font-semibold">
                        {character.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg">{character.name}</h3>
                    <p className="text-slate-500 text-sm">
                      {character.species} - {character.gender}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
