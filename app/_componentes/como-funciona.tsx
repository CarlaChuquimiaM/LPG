import type { Convocatoria } from "@/lib/api";
import type { NombreIcono } from "./iconos";
import { IconoRedondo } from "./iconos";
import { Bajada, TARJETA, Titulo } from "./ui";
import { Video } from "./video";

const PASOS: { icono: NombreIcono; titulo: string; texto: string }[] = [
  {
    icono: "billetera",
    titulo: "Inviertes",
    texto: "Compras tus cupos en el ganado.",
  },
  {
    icono: "documento",
    titulo: "Recibes tu contrato",
    texto: "Te entregamos tu contrato con firma digital acreditada por AGETIC.",
  },
  {
    icono: "planta",
    titulo: "Cuidamos el ganado",
    texto: "Compramos, cuidamos, criamos y engordamos.",
  },
  {
    icono: "etiqueta",
    titulo: "Vendemos",
    texto: "Buscamos el mejor precio de venta.",
  },
  {
    icono: "moneda",
    titulo: "Recibes tu ganancia",
    texto: "Te la entregamos después de la venta.",
  },
  {
    icono: "qr",
    titulo: "Cómo cobras",
    texto: "Por QR bancario en bolivianos o en USDT.",
  },
];

// Celular (C-11): video y lista en fondo claro. Web: fondo verde oscuro, video a la izquierda y pasos a la derecha.
export function ComoFunciona({ c }: { c: Convocatoria }) {
  return (
    <section
      id="asi-funciona"
      className="scroll-mt-[84px] px-5 py-4 md:bg-verde-oscuro md:px-0 md:py-24 md:text-white"
    >
      <div className="mx-auto max-w-[1200px] md:px-10">
        <Titulo>Cómo funciona la aplicación</Titulo>
        <Bajada className="md:text-verde-suave">
          Tu inversión, paso a paso.
        </Bajada>
        <div className="mt-3.5 flex flex-col gap-5 md:mt-10 md:grid md:grid-cols-2 md:items-stretch md:gap-14">
          <Video
            video={c.videos.asiFunciona}
            titulo="Así funciona"
            className="h-[200px] rounded-[22px] shadow-[0_10px_24px_rgba(16,61,43,.16)] md:h-auto md:min-h-[480px] md:rounded-[28px] md:shadow-[0_14px_36px_rgba(16,61,43,.16)]"
          />
          <ol className="flex flex-col gap-3 md:gap-3.5">
            {PASOS.map((p) => (
              <li
                key={p.titulo}
                className={`${TARJETA} flex items-center gap-3.5 px-4 py-3.5 md:gap-4 md:px-[22px] md:py-[18px]`}
              >
                <IconoRedondo
                  nombre={p.icono}
                  clase="h-11 w-11 bg-panel-verde text-verde md:h-[52px] md:w-[52px]"
                />
                <div className="flex flex-col gap-0.5 leading-tight">
                  <b className="md:text-lg">{p.titulo}</b>
                  <span className="text-sm leading-[1.35] text-texto-tenue md:text-[15px]">
                    {p.texto}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
