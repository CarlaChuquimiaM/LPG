import type { Convocatoria } from "@/lib/api";
import type { NombreIcono } from "./iconos";
import { Icono, IconoRedondo } from "./iconos";
import { Bajada, Foto, PASTILLA, TARJETA, TARJETA_TINTE, Titulo } from "./ui";

// Color del puntito de cada raza, en el orden en que llegan.
const PUNTOS = ["bg-verde", "bg-dorado", "bg-verde-oscuro"];

const EXPORTACION: { icono: NombreIcono; texto: string }[] = [
  { icono: "ubicacion", texto: "Origen controlado" },
  { icono: "escudoCheck", texto: "Solo lo autorizado" },
  { icono: "documento", texto: "Expediente completo" },
];

// Celular (C-14): fondo claro, foto debajo del título. Web: fondo verde oscuro, foto a la izquierda.
export function Ganado({ c }: { c: Convocatoria }) {
  const g = c.ganado;
  const datos: { icono: NombreIcono; color: string; valor: string; etiqueta: string }[] = [
    { icono: "macho", color: "bg-panel-verde text-verde", valor: g.sexo, etiqueta: "Sexo" },
    { icono: "calendario", color: "bg-crema text-dorado-texto", valor: g.edad, etiqueta: "Edad" },
    { icono: "peso", color: "bg-panel-verde text-verde", valor: g.peso, etiqueta: "kg estimado" },
  ];

  return (
    <section id="ganado" className="scroll-mt-[84px] px-5 py-4 md:bg-verde-oscuro md:px-0 md:py-24 md:text-white">
      <div className="mx-auto grid max-w-[1200px] gap-3.5 md:grid-cols-2 md:gap-x-[72px] md:gap-y-0 md:px-10">
        <div className="md:col-start-2 md:row-start-1 md:self-end">
          <span className="hidden text-sm font-bold uppercase tracking-[.12em] text-acento md:block">El ganado</span>
          <Titulo className="md:mt-2.5">Ganado en la finca</Titulo>
          <Bajada className="md:text-verde-suave">
            {g.descripcion} de {g.edad}
          </Bajada>
        </div>

        <Foto
          src={c.fotos.ganado}
          alt="Toro de engorde"
          className="h-[300px] rounded-[26px] md:col-start-1 md:row-span-2 md:row-start-1 md:h-[640px] md:rounded-[28px] md:[&>span]:hidden"
        >
          {c.exportacion && (
            <span className={`${PASTILLA} absolute left-3.5 top-3.5 bg-white text-texto md:hidden`}>
              Apto para exportación
            </span>
          )}
        </Foto>

        <div className="flex flex-col gap-3.5 text-texto md:col-start-2 md:row-start-2 md:mt-8 md:gap-4 md:self-start">
          <ul className={`${TARJETA} grid grid-cols-3 rounded-3xl py-3 md:gap-3 md:border-0 md:bg-transparent md:py-0 md:shadow-none`}>
            {datos.map((d, i) => (
              <li
                key={d.etiqueta}
                className={`flex flex-col items-center gap-1.5 px-1 py-0.5 text-center leading-[1.1] md:rounded-[22px] md:border-[1.5px] md:border-verde-suave md:bg-white md:px-3 md:py-5 ${
                  i > 0 ? "border-l-[1.5px] border-linea" : ""
                }`}
              >
                <IconoRedondo nombre={d.icono} clase={`h-[46px] w-[46px] ${d.color}`} tam={24} />
                <b className="text-[17px] md:text-xl">{d.valor}</b>
                <span className="text-xs text-texto-tenue md:text-[15px]">{d.etiqueta}</span>
              </li>
            ))}
          </ul>

          <div className={`${TARJETA} flex flex-col gap-2.5 rounded-3xl px-3.5 py-3 md:gap-3.5 md:rounded-[22px] md:px-[22px] md:py-[18px]`}>
            <div className="flex items-center justify-between">
              <b className="md:text-lg">Razas</b>
              <span className="flex items-center gap-1.5 rounded-full bg-crema px-2.5 py-1 text-[13px] font-bold text-dorado-texto md:px-3 md:text-sm">
                <Icono nombre="dado" tam={16} />
                Por sorteo
              </span>
            </div>
            <ul className="flex gap-2">
              {c.razas.map((r, i) => (
                <li
                  key={r}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-raza-borde bg-raza px-1.5 py-2 text-[14.5px] font-bold md:text-[15px]"
                >
                  <i className={`h-[9px] w-[9px] rounded-full ${PUNTOS[i % PUNTOS.length]}`} />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {c.exportacion && (
            <div className={`${TARJETA_TINTE} flex flex-col gap-2.5 px-3.5 py-3 md:gap-3.5 md:rounded-[22px] md:px-[22px] md:py-[18px]`}>
              <b className="flex items-center gap-2 text-verde md:text-[17px]">
                <Icono nombre="mundo" tam={22} />
                Apto para exportación
              </b>
              <ul className="grid grid-cols-3 gap-1.5 md:gap-2">
                {EXPORTACION.map((x) => (
                  <li
                    key={x.texto}
                    className="flex flex-col items-center gap-1 text-center text-xs font-bold leading-[1.1] text-texto-suave md:gap-1.5 md:text-sm"
                  >
                    <IconoRedondo nombre={x.icono} clase="h-11 w-11 bg-white text-verde md:h-12 md:w-12" />
                    {x.texto}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
