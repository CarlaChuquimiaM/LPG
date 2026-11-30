import Image from "next/image";
import type { ReactNode } from "react";

export const ENLACE_APP = process.env.NEXT_PUBLIC_ENLACE_APP || "";

export function BotonDescarga({ claro = false }: { claro?: boolean }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-semibold transition";
  const estilo = claro
    ? "bg-white text-verde hover:bg-verde-suave"
    : "bg-verde text-white hover:bg-verde-oscuro";
  if (!ENLACE_APP)
    return (
      <span className={`${base} ${estilo} cursor-default opacity-90`}>
        App muy pronto en Play Store
      </span>
    );
  return (
    <a href={ENLACE_APP} className={`${base} ${estilo}`}>
      Descargar la app
    </a>
  );
}

export function Seccion({
  id,
  titulo,
  subtitulo,
  children,
  fondo = "",
}: {
  id: string;
  titulo: string;
  subtitulo?: string;
  children: ReactNode;
  fondo?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 ${fondo}`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-bold md:text-4xl">{titulo}</h2>
        {subtitulo && (
          <p className="mt-3 max-w-2xl text-lg text-texto-suave">{subtitulo}</p>
        )}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function Foto({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-3xl ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
    </div>
  );
}

export function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="rounded-2xl border border-verde-suave bg-white p-5">
      <p className="text-sm font-semibold text-texto-suave">{etiqueta}</p>
      <p className="mt-1 text-2xl font-bold">{valor}</p>
    </div>
  );
}

export function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-verde text-sm text-white">
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}
