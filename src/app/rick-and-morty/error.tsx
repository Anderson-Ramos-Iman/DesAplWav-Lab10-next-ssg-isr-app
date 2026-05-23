"use client";

import { useEffect } from "react";
import { IoRefresh, IoWarning } from "react-icons/io5";

interface RickAndMortyErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function RickAndMortyError({
  error,
  unstable_retry,
}: RickAndMortyErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-3xl mx-auto bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-linear-to-r from-black to-green-900 p-8 text-center">
          <IoWarning size={56} className="text-yellow-300 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white">
            Algo salio mal en el multiverso
          </h1>
          <p className="text-green-100 text-lg mt-3">
            No se pudo cargar la informacion de Rick and Morty.
          </p>
        </div>

        <div className="p-8 text-center">
          <p className="text-slate-600 mb-6">
            Intenta abrir otro portal para recargar esta seccion.
          </p>
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex items-center gap-2 bg-black hover:bg-green-900 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            <IoRefresh size={20} />
            Intentar nuevamente
          </button>
        </div>
      </div>
    </div>
  );
}
