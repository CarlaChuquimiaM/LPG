import type { ReactNode } from "react";
import type { Convocatoria } from "@/lib/api";
import { ContratoModal } from "./contrato-modal";
import type { NombreIcono } from "./iconos";
import { IconoRedondo } from "./iconos";
import { Bajada, PASTILLA, Titulo } from "./ui";
import { Video } from "./video";

const FILAS: {
  icono: NombreIcono;
  color: string;
  texto: ReactNode;
  extra?: ReactNode;
}[] = [
  {
    icono: "check",
    color: "bg-panel-verde text-verde",
    texto: (
      <>
        Cada actividad se registra con una <b>huella criptográfica</b> en 
        <b> blockchain</b>
      </>
    ),
    extra: (
      <span className={`${PASTILLA} ml-auto shrink-0 bg-verde text-white`}>
        BLOCKCHAIN
      </span>
    ),
  },
  {
    icono: "escudo",
    color: "bg-panel-verde text-verde",
    texto: (
      <>
        <b>Cualquiera puede verificar:</b> todo es público y pueden impugnar.
      </>
    ),
  },
  {
    icono: "ubicacion",
    color: "bg-crema text-dorado-texto",
    texto: "Puedes visitar la finca",
  },
  {
    icono: "enVivo",
    color: "bg-alerta-fondo text-alerta",
    texto: "Podrás ver el ganado en vivo",
    extra: (
      <span className={`${PASTILLA} ml-auto shrink-0 bg-alerta text-white`}>
        EN VIVO
      </span>
    ),
  },
  {
    icono: "campana",
    color: "bg-chip text-verde",
    texto: "Avisos al instante de cada actividad",
  },
];

// Celular (C-12): título, video, lista y contrato. Web: video a la izquierda, texto a la derecha.
export function Seguridad({ c }: { c: Convocatoria }) {
  return (
    <section
      id="seguridad"
      className="scroll-mt-[84px] px-5 py-4 md:px-0 md:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-3.5 md:grid-cols-[1.1fr_1fr] md:gap-x-[72px] md:gap-y-0 md:px-10">
        <div className="md:col-start-2 md:row-start-1 md:self-end">
          <Titulo className="md:text-4xl">
            Por qué es más seguro que otros
          </Titulo>
          <Bajada>Cada paso, registrado y abierto para ti.</Bajada>
        </div>

        <Video
          video={c.videos.seguridad}
          titulo="Seguridad"
          className="mb-2 h-[190px] rounded-[22px] md:col-start-1 md:row-span-2 md:row-start-1 md:mb-0 md:h-[440px] md:rounded-[28px] md:shadow-[0_14px_36px_rgba(16,61,43,.16)]"
        />

        <div className="md:col-start-2 md:row-start-2 md:self-start">
          <ul className="border-t border-linea-media md:mt-6 md:border-verde-suave">
            {FILAS.map((f) => (
              <li
                key={f.icono}
                className="flex items-center gap-3.5 border-b border-linea-media px-0.5 py-3.5 md:gap-5 md:border-verde-suave md:px-1 md:py-2"
              >
                <IconoRedondo
                  nombre={f.icono}
                  tam={18}
                  clase={`h-9 w-9 md:h-[52px] md:w-[52px] ${f.color}`}
                />
                <span className="leading-snug md:text-[19px]">{f.texto}</span>
                {f.extra}
              </li>
            ))}
          </ul>
          <ContratoModal />
        </div>
      </div>
    </section>
  );
}
