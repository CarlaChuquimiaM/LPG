"use client";

import { useState } from "react";

export function ContratoModal() {
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="mt-5 flex max-w-[460px] flex-col gap-2.5 md:mt-6 md:gap-3.5">
      <b className="font-semibold text-texto-suave md:text-xl md:font-bold md:text-texto">Modelo del contrato vacío</b>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-verde bg-white px-7 font-semibold text-verde hover:bg-panel-verde md:min-h-14 md:border-2 md:text-lg md:font-bold"
      >
        Ver contrato
      </button>

      {abierto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contrato vacío"
          onClick={() => setAbierto(false)}
          className="fixed inset-0 z-30 flex items-center justify-center bg-verde-oscuro/60 p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[440px] flex-col gap-4 rounded-3xl bg-white p-7 text-texto"
          >
            <div className="flex items-center justify-between">
              <b className="text-xl">Contrato vacío</b>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                className="min-h-11 text-base font-semibold text-verde"
              >
                Cerrar
              </button>
            </div>
            <div className="rounded-2xl border border-dashed border-[#C9DBBF] p-8 text-center text-texto-suave">
              Sin firma
            </div>
            {/* TODO: enlazar el PDF del contrato vacío cuando esté listo. */}
            <button
              type="button"
              disabled
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-verde px-7 text-lg font-bold text-white opacity-60"
            >
              Descargar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}