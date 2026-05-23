"use client";

import { useEffect } from "react";
import { IoRefresh, IoWarning } from "react-icons/io5";

interface PokemonErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function PokemonError({
  error,
  unstable_retry,
}: PokemonErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-linear-to-r from-black to-purple-900 p-8 text-center">
          <IoWarning size={56} className="text-yellow-300 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white">
            Ocurrio un error
          </h1>
          <p className="text-white text-lg mt-3">
            No se pudo cargar la informacion del Pokemon.
          </p>
        </div>

        <div className="p-8 text-center">
          <p className="text-gray-700 mb-6">
            Intenta nuevamente para recargar esta seccion del Pokedex.
          </p>
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex items-center gap-2 bg-black hover:bg-purple-900 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            <IoRefresh size={20} />
            Intentar nuevamente
          </button>
        </div>
      </div>
    </div>
  );
}
