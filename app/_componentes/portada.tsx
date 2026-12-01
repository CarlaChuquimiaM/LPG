import Link from "next/link";
import type { Convocatoria } from "@/lib/api";
import { describirEstado } from "@/lib/api";
import { SECCIONES } from "@/lib/sitio";
import { IconoRedondo } from "./iconos";
import { TransparenciaTotal } from "./marca";
import { BotonInvertir, Foto, TARJETA } from "./ui";

const TITULO = "Sé ganadero desde tu casa.";
const BAJADA = "Invierte con seguridad y transparencia.";

function Rendimiento({
  c,
  className = "",
}: {
  c: Convocatoria;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3.5 md:gap-[18px] ${className}`}>
      <span className="text-[40px] font-bold leading-none text-verde md:text-5xl">
        {c.rendimiento}
      </span>
      <b className="text-[17px] leading-tight">
        de ganancia estimada
        <br />
        {c.plazo}
      </b>
    </div>
  );
}

export function Portada({ c }: { c: Convocatoria }) {
  return (
    <>
      {/* Celular: foto a todo el ancho y la tarjeta del rendimiento flotando abajo */}
      <section className="relative mt-3.5 md:hidden">
        <Foto
          src={c.fotos.portada}
          alt="Ganado de la inversión"
          className="h-[400px] rounded-b-[32px]"
          sizes="100vw"
          prioridad
        >
          <TransparenciaTotal className="absolute right-5 top-4" />
          <div className="absolute inset-x-5 bottom-11 text-white">
            <h1 className="text-[32px] font-bold leading-[1.1]">{TITULO}</h1>
            <p className="mt-1.5 text-panel-verde">{BAJADA}</p>
          </div>
        </Foto>
        <Rendimiento
          c={c}
          className="absolute inset-x-5 -bottom-6 rounded-3xl bg-white px-[18px] py-3.5 shadow-[0_6px_18px_rgba(16,61,43,.18)]"
        />
      </section>

      {/* Web: texto a la izquierda, foto a la derecha */}
      <section className="mx-auto hidden max-w-[1200px] grid-cols-[1.05fr_1fr] items-center gap-16 px-10 pb-24 pt-14 md:grid">
        <div>
          <h1 className="text-[60px] font-bold leading-[1.02] tracking-[-.02em]">
            {TITULO}
          </h1>
          <p className="mt-3 text-[21px] text-texto-suave">{BAJADA}</p>
          <div className="mt-5 max-w-[460px]">
            <BotonInvertir className="w-full" />
          </div>
        </div>
        <Foto
          src={c.fotos.portada}
          alt="Ganado de la inversión"
          className="h-[600px] rounded-[28px] shadow-[0_14px_36px_rgba(16,61,43,.16)]"
          prioridad
        >
          <TransparenciaTotal className="absolute left-6 top-6" />
        </Foto>
      </section>
    </>
  );
}

export function TarjetaCupos({
  c,
  className = "",
}: {
  c: Convocatoria;
  className?: string;
}) {
  const e = describirEstado(c.estado);
  return (
    <div
      className={`${TARJETA} flex flex-col gap-2 px-4 py-3.5 md:px-[26px] md:py-[22px] ${className}`}
    >
      <div className="flex items-center gap-3.5 md:gap-4">
        <IconoRedondo
          nombre="personas"
          clase="h-11 w-11 bg-panel-verde text-verde md:h-[52px] md:w-[52px]"
        />
        <div className="flex flex-1 flex-col gap-0.5">
          <b className="md:text-lg">Cupos disponibles</b>
          <span className="text-sm text-texto-tenue md:text-[15px]">
            {e.abierta ? "De la convocatoria" : e.pill}
          </span>
        </div>
        <b className="text-2xl leading-none text-verde md:text-[32px]">
          {c.cuposDisponibles} de {c.cuposTotal}
        </b>
      </div>
      {e.nota && <p className="text-sm text-texto-suave">{e.nota}</p>}
    </div>
  );
}

// Franja web con el rendimiento y los cupos.
export function Resumen({ c }: { c: Convocatoria }) {
  return (
    <section className="bg-verde-suave py-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-10">
        <Rendimiento c={c} className={`${TARJETA} px-[26px] py-[22px]`} />
        <TarjetaCupos c={c} />
      </div>
    </section>
  );
}

// Celular: los 4 recuadros que abren cada sección en su propia pantalla.
export function Accesos({ c }: { c: Convocatoria }) {
  const recuadros = [
    {
      href: SECCIONES.asiFunciona.ruta,
      foto: c.videos.asiFunciona.portada,
      texto: "Cómo funciona la aplicación",
    },
    {
      href: SECCIONES.seguridad.ruta,
      foto: c.videos.seguridad.portada,
      texto: "Por qué es más seguro que otros",
    },
    {
      href: SECCIONES.ganado.ruta,
      foto: c.fotos.ganado,
      texto: "Ganado en la finca",
    },
    {
      href: SECCIONES.finca.ruta,
      foto: c.fotos.finca,
      texto: "Sobre la finca y su garantía",
    },
  ];
  return (
    <nav aria-label="Secciones" className="grid grid-cols-2 gap-2.5">
      {recuadros.map((r) => (
        <Link
          key={r.href}
          href={r.href}
          className="block rounded-[22px] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-verde"
        >
          <Foto src={r.foto} className="h-[150px] rounded-[22px]" sizes="50vw">
            <b className="absolute inset-x-3 bottom-2.5 text-[17px] leading-[1.15] text-white">
              {r.texto}
            </b>
          </Foto>
        </Link>
      ))}
    </nav>
  );
}
