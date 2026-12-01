import Image from "next/image";
import type { ReactNode } from "react";
import { ENLACE_APP } from "@/lib/sitio";

// Clases repetidas del prototipo.
export const TARJETA =
  "rounded-[22px] border-[1.5px] border-verde-suave bg-white text-texto shadow-[0_2px_8px_rgba(16,61,43,.05)]";
export const TARJETA_TINTE = "rounded-3xl border-[1.5px] border-borde-tinte bg-panel-verde text-texto";
export const PASTILLA = "inline-block rounded-full px-3 py-1 text-[13px] font-bold";

// «Quiero invertir» lleva a la app. Sin enlace todavía, avisa que viene pronto.
// `menu` = el botón chico verde claro de la barra web.
export function BotonInvertir({ menu = false, className = "" }: { menu?: boolean; className?: string }) {
  const tam = menu ? "min-h-12 px-6 text-base" : "min-h-14 px-7 text-lg";
  const color = menu ? "bg-acento text-verde-oscuro" : "bg-verde text-white";
  const base = `inline-flex items-center justify-center rounded-full font-bold ${tam} ${color} ${className}`;
  if (!ENLACE_APP) return <span className={`${base} cursor-default opacity-90`}>App muy pronto</span>;
  return (
    <a href={ENLACE_APP} className={`${base} transition ${menu ? "hover:bg-white" : "hover:bg-verde-oscuro"}`}>
      Quiero invertir
    </a>
  );
}

// Foto que llena su contenedor, con sombreado abajo para leer texto encima.
export function Foto({
  src,
  alt = "",
  className = "",
  sombreado = true,
  sizes = "(min-width: 768px) 50vw, 100vw",
  prioridad = false,
  children,
}: {
  src: string;
  alt?: string;
  className?: string;
  sombreado?: boolean;
  sizes?: string;
  prioridad?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden bg-verde-suave ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} priority={prioridad} />
      {sombreado && (
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,61,43,0)_35%,rgba(16,61,43,.82)_100%)]" />
      )}
      {children}
    </div>
  );
}

// Título de sección: 24 px en el celular, 44 px en la web.
export function Titulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-2xl font-bold leading-[1.1] md:text-[44px] md:tracking-[-.01em] ${className}`}>{children}</h2>
  );
}

export function Bajada({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-2 font-semibold text-texto-suave md:mt-3 md:text-[19px] md:font-normal ${className}`}>{children}</p>;
}
