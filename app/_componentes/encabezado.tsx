import Link from "next/link";
import { SECCIONES } from "@/lib/sitio";
import { Icono } from "./iconos";
import { Logo } from "./marca";
import { BotonInvertir } from "./ui";

// Celular: barra clara con el logo (y «Volver» en las pantallas de detalle).
// Web: barra verde oscuro fija con el menú.
export function Encabezado({ volver = false }: { volver?: boolean }) {
  return (
    <>
      <header className="flex items-center justify-between px-5 pt-4 md:hidden">
        {volver ? (
          <Link href="/" className="-ml-2 flex min-h-11 items-center gap-1 pr-3 text-base font-semibold text-verde">
            <Icono nombre="atras" tam={22} />
            Volver
          </Link>
        ) : (
          <Link href="/" aria-label="Inicio">
            <Logo className="text-xl" />
          </Link>
        )}
      </header>

      <header className="sticky top-0 z-20 hidden border-b border-linea-oscura bg-verde-oscuro text-white md:block">
        <nav className="mx-auto flex h-[84px] max-w-[1200px] items-center justify-between px-10">
          <Link href="/" aria-label="Inicio">
            <Logo oscuro className="text-[22px]" />
          </Link>
          <div className="flex items-center gap-[34px] text-base font-semibold">
            {Object.values(SECCIONES).map((s) => (
              <Link key={s.ruta} href={s.ancla} className="hover:text-acento">
                {s.menu}
              </Link>
            ))}
            <BotonInvertir menu />
          </div>
        </nav>
      </header>
    </>
  );
}
