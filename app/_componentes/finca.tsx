import type { Convocatoria } from "@/lib/api";
import { Icono, IconoRedondo } from "./iconos";
import { Foto, PASTILLA, TARJETA, TARJETA_TINTE, Titulo } from "./ui";

function enlaceMapa(mapa: NonNullable<Convocatoria["mapa"]>) {
  return `https://www.google.com/maps?q=${mapa.latitud},${mapa.longitud}`;
}

// Celular (C-13): título, foto y tarjetas. Web: foto a la izquierda, tarjetas a la derecha.
export function Finca({ c }: { c: Convocatoria }) {
  const { telefono, whatsapp, correo } = c.contacto;
  const contactos = [
    { icono: "telefono", color: "bg-chip text-verde", texto: telefono, href: `tel:${telefono.replace(/\s/g, "")}` },
    {
      icono: "mensaje",
      color: "bg-acento text-white",
      texto: `WhatsApp: ${whatsapp}`,
      href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`,
    },
    { icono: "correo", color: "bg-crema text-dorado-texto", texto: correo, href: `mailto:${correo}` },
  ] as const;

  return (
    <section id="finca" className="scroll-mt-[84px] px-5 py-4 md:px-0 md:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-3.5 md:grid-cols-[1.15fr_1fr] md:gap-x-[72px] md:gap-y-5 md:px-10">
        <Titulo className="md:col-span-2 md:row-start-1 md:mb-5">Sobre la finca y su garantía</Titulo>

        <Foto
          src={c.fotos.finca}
          alt={c.finca}
          className="h-[249px] rounded-[26px] md:col-start-1 md:row-start-2 md:h-[480px] md:rounded-[28px]"
        >
          {c.mapa && (
            <a
              href={enlaceMapa(c.mapa)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PASTILLA} absolute right-3.5 top-3.5 flex min-h-8 items-center bg-white/90 text-texto hover:bg-white md:right-6 md:top-6`}
            >
              Ver mapa ›
            </a>
          )}
          <div className="absolute inset-x-3.5 bottom-3 flex flex-col leading-[1.15] text-white md:inset-x-7 md:bottom-[26px] md:leading-[1.2]">
            <b className="text-[17px] md:text-[34px]">{c.finca}</b>
            <span className="md:text-[17px] md:text-panel-verde">{c.ubicacion}</span>
          </div>
        </Foto>

        <div className="flex flex-col gap-3.5 md:col-start-2 md:row-start-2 md:gap-5 md:self-center">
          <div className={`${TARJETA_TINTE} flex items-center gap-3.5 px-4 py-3.5 md:gap-5 md:rounded-[22px] md:px-[26px] md:py-6`}>
            <IconoRedondo nombre="escudoCheck" tam={32} clase="h-[62px] w-[62px] bg-verde text-white md:h-[68px] md:w-[68px]" />
            <div className="flex flex-col leading-[1.15] md:leading-[1.2]">
              <small className="text-[13px] font-bold text-texto-tenue md:text-[15px] md:font-normal">
                Garantía de la finca de
              </small>
              <b className="text-[34px] leading-none text-verde md:text-[40px] md:leading-[1.1]">{c.garantia}</b>
              <small className="text-[13px] text-texto-tenue md:text-[15px]">Cubre si algún registro no es correcto</small>
            </div>
          </div>

          <div className={`${TARJETA} flex flex-col rounded-3xl px-3.5 pb-1 pt-3 md:rounded-[22px] md:px-[26px] md:py-3`}>
            <b className="pb-1 md:pb-1.5 md:pt-2.5 md:text-[17px]">Contacto</b>
            {contactos.map((x) => (
              <a
                key={x.icono}
                href={x.href}
                className="flex min-h-[50px] items-center gap-3 border-t border-linea hover:text-verde md:gap-3.5 md:py-3.5 md:text-[17px]"
              >
                <IconoRedondo nombre={x.icono} tam={18} clase={`h-[38px] w-[38px] md:h-10 md:w-10 ${x.color}`} />
                {x.texto}
              </a>
            ))}
          </div>

          <details className={`${TARJETA} group px-3.5 py-3 md:px-5 md:py-4`}>
            <summary className="flex cursor-pointer list-none items-center gap-3 md:gap-3.5 [&::-webkit-details-marker]:hidden">
              <IconoRedondo nombre="documento" tam={20} clase="h-11 w-11 bg-chip text-verde" />
              <b className="flex-1 leading-tight md:text-[17px]">
                {c.documentos.length} documentos disponibles al registrarte
              </b>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-verde text-white transition group-open:rotate-180">
                <Icono nombre="abajo" tam={18} />
              </span>
            </summary>
            <ul className="mt-2">
              {c.documentos.map((d) => (
                <li key={d} className="flex items-center gap-2.5 border-t border-linea py-2.5 text-[15px] font-semibold">
                  <IconoRedondo nombre="check" tam={12} clase="h-[22px] w-[22px] bg-verde text-white" />
                  {d}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
