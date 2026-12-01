import Link from "next/link";
import type { Convocatoria } from "@/lib/api";
import { anioActual } from "@/lib/api";
import { REDES, SECCIONES } from "@/lib/sitio";
import type { NombreIcono } from "./iconos";
import { IconoRedondo } from "./iconos";
import { Logo } from "./marca";

const TITULO_COLUMNA = "text-sm font-bold uppercase tracking-[.12em] text-acento";

// Celular: tarjeta verde oscuro con todo en una columna. Web: marca, secciones y contacto en tres columnas.
export async function Pie({ c }: { c: Convocatoria }) {
  const anio = await anioActual();
  const { telefono, whatsapp, correo } = c.contacto;
  const contactos: { icono: NombreIcono; texto: string; href: string }[] = [
    { icono: "telefono", texto: telefono, href: `tel:${telefono.replace(/\s/g, "")}` },
    { icono: "mensaje", texto: `WhatsApp: ${whatsapp}`, href: `https://wa.me/${whatsapp.replace(/\D/g, "")}` },
    { icono: "correo", texto: correo, href: `mailto:${correo}` },
  ];

  return (
    <footer className="mt-8 rounded-t-[26px] bg-verde-oscuro px-5 pb-5 pt-6 text-white md:mt-0 md:rounded-none md:px-0 md:pb-8 md:pt-16">
      <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-16 md:px-10">
        <div className="flex flex-col gap-3 md:gap-4">
          <Logo oscuro className="text-[19px] md:text-[22px]" />
          <p className="hidden max-w-[340px] leading-snug text-verde-suave md:block">
            Invierte en ganado de engorde con cada paso registrado y abierto en blockchain.
          </p>
          <div className="flex flex-wrap gap-2 md:mt-1 md:gap-2.5">
            {REDES.map((r) => (
              <a
                key={r.nombre}
                href={r.url}
                className="rounded-full border-[1.5px] border-linea-oscura px-3 py-1.5 text-[13px] font-semibold md:px-4 md:py-2 md:text-sm transition-colors hover:border-acento hover:text-acento"
              >
                {r.nombre}
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Secciones" className="hidden flex-col gap-3.5 md:flex">
          <b className={TITULO_COLUMNA}>Secciones</b>
          {Object.values(SECCIONES).map((s) => (
            <span key={s.ruta} className="w-fit text-verde-suave">
              {/* En el celular cada sección tiene su ruta; en la web es un ancla de la portada. */}
              <Link href={s.ruta} className="transition-colors hover:text-white md:hidden">
                {s.menu}
              </Link>
              <Link href={s.ancla} className="hidden transition-colors hover:text-white md:inline">
                {s.menu}
              </Link>
            </span>
          ))}
        </nav>

        <div className="flex flex-col gap-2 md:gap-3.5">
          <b className={`${TITULO_COLUMNA} hidden md:block`}>Contacto</b>
          {contactos.map((x) => (
            <a
              key={x.icono}
              href={x.href}
              className="group flex w-fit items-center gap-2.5 text-[15px] text-verde-suave md:gap-3 md:text-base transition-colors hover:text-white"
            >
              <IconoRedondo
                nombre={x.icono}
                tam={16}
                clase="h-7 w-7 bg-linea-oscura md:h-9 md:w-9 text-acento transition-colors group-hover:bg-acento group-hover:text-verde-oscuro"
              />
              {x.texto}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-[1200px] md:mt-14 md:px-10">
        <p className="border-t border-linea-oscura pt-4 text-xs md:pt-6 text-verde-suave md:text-center md:text-sm">
          Copyright © {anio}. Sistema creado y desarrollado por Blockchain Consultora. Todos los derechos están
          reservados.
        </p>
      </div>
    </footer>
  );
}
