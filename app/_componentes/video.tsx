"use client";

import { useState } from "react";
import type { Video as DatosVideo } from "@/lib/api";
import { Play } from "./iconos";
import { Foto } from "./ui";

// Portada con botón de reproducir. Al tocarlo, cambia por el video (archivos en public/videos/).
export function Video({ video, titulo, className }: { video: DatosVideo; titulo: string; className: string }) {
  const [reproduciendo, setReproduciendo] = useState(false);
  const etiqueta = `${titulo} · ${video.duracion}`;

  if (reproduciendo && video.url)
    return (
      <div className={`relative overflow-hidden bg-black ${className}`}>
        <video src={video.url} poster={video.portada} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-contain">
          Tu navegador no puede reproducir este video.
        </video>
      </div>
    );

  return (
    <Foto src={video.portada} className={className}>
      {video.url && (
        <button
          type="button"
          onClick={() => setReproduciendo(true)}
          aria-label={`Ver video: ${etiqueta}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white/95 pl-[3px] text-verde md:h-[72px] md:w-[72px] md:pl-1">
            <Play tam={24} />
          </span>
        </button>
      )}
      <b className="pointer-events-none absolute inset-x-3.5 bottom-3 text-[17px] text-white md:inset-x-6 md:bottom-5 md:text-xl">
        {etiqueta}
      </b>
    </Foto>
  );
}
