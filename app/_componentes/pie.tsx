import type { Convocatoria } from "@/lib/api";
import { anioActual } from "@/lib/api";
import { REDES } from "@/lib/sitio";
import { Logo } from "./marca";

export async function Pie({ c }: { c: Convocatoria }) {
  const anio = await anioActual();
  const { telefono, whatsapp, correo } = c.contacto;
  return (
    <footer className="mt-10 rounded-[26px] bg-verde-oscuro px-5 pb-7 pt-8 text-white md:mt-0 md:rounded-none md:border-t md:border-linea-oscura md:px-0 md:pb-10 md:pt-14">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-8 md:px-10">
        <Logo oscuro className="text-[19px] md:text-[22px]" />
        <div className="flex flex-col gap-2.5 text-base text-verde-suave md:gap-2">
          <a href={`tel:${telefono.replace(/\s/g, "")}`} className="hover:text-white">
            {telefono}
          </a>
          <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} className="hover:text-white">
            WhatsApp: {whatsapp}
          </a>
          <a href={`mailto:${correo}`} className="hover:text-white">
            {correo}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-[1200px] flex-col gap-6 md:mt-8 md:flex-row md:flex-wrap md:items-center md:justify-between md:border-t md:border-linea-oscura md:px-10 md:pt-7">
        <div className="flex flex-wrap gap-5 text-[15px] font-semibold md:gap-2.5 md:text-sm">
          {REDES.map((r) => (
            <a
              key={r.nombre}
              href={r.url}
              className="hover:text-acento md:rounded-full md:border-[1.5px] md:border-linea-oscura md:px-[18px] md:py-2.5"
            >
              {r.nombre}
            </a>
          ))}
        </div>
        <p className="border-t border-linea-oscura pt-[18px] text-[13px] text-verde-suave md:border-0 md:pt-0 md:text-sm">
          Copyright © {anio}. Sistema creado y desarrollado por Blockchain Consultora. Todos los derechos están
          reservados.
        </p>
      </div>
    </footer>
  );
}
