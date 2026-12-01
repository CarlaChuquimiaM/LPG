import Image from "next/image";
import type { ReactNode } from "react";
export { Seguridad } from "./seguridad";
import type { Convocatoria } from "@/lib/api";
import { anioActual, describirEstado } from "@/lib/api";
import { BotonDescarga, ENLACE_APP, Foto, Seccion } from "./ui";

const MENU = [
  ["#asi-funciona", "Cómo se calcula"],
  ["#seguridad", "Seguridad"],
  ["#ganado", "El ganado"],
  ["#finca", "La finca"],
  ["#condiciones", "Condiciones"],
];

const ETIQUETA = "text-sm font-bold uppercase tracking-[0.12em]";

export function Encabezado() {
  return (
    <header className="sticky top-0 z-20 bg-verde-oscuro">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a
          href="#"
          className="flex items-center gap-3 text-lg font-bold text-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/icon.png" alt="" className="h-10 w-10 rounded-xl" />
          Ganadería
        </a>
        <ul className="hidden gap-8 text-sm font-semibold text-white md:flex">
          {MENU.map(([href, texto]) => (
            <li key={href}>
              <a href={href} className="hover:text-acento">
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#descargar"
          className="rounded-full bg-acento px-5 py-3 text-sm font-semibold text-verde-oscuro hover:bg-white"
        >
          Quiero invertir
        </a>
      </nav>
    </header>
  );
}

export function Portada({ c }: { c: Convocatoria }) {
  const e = describirEstado(c.estado);
  const tomados = c.cuposTotal - c.cuposDisponibles;
  const pct = e.llena ? 100 : (tomados / c.cuposTotal) * 100;
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-block rounded-full bg-acento px-4 py-1.5 text-sm font-semibold text-verde-oscuro">
            {e.pill} · {c.finca}
          </span>
          <h1 className="mt-6 text-5xl font-bold leading-none tracking-tight text-texto md:text-[68px]">
            Sé ganadero desde tu casa.
          </h1>
          <p className="mt-5 max-w-lg text-xl text-texto-suave md:text-[21px]">
            Invierte en un animal de la finca y míralo crecer, kilo a kilo,
            desde la app.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-verde-suave pt-8">
            <div>
              <p className="text-4xl font-bold text-verde">{c.rendimiento}</p>
              <p className="mt-1 text-sm text-texto-suave">
                Rendimiento estimado
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-texto">{c.plazo}</p>
              <p className="mt-1 text-sm text-texto-suave">Plazo estimado</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-texto">{c.inviertes}</p>
              <p className="mt-1 text-sm text-texto-suave">
                Inversión por cupo
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BotonDescarga />
            <a
              href="#asi-funciona"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-verde-suave px-7 text-base font-semibold text-verde hover:bg-panel-verde"
            >
              Cómo se calcula
            </a>
          </div>
          <p className="mt-4 text-sm text-texto-suave">
            Estimado casi real. Los montos son estimados.
          </p>
        </div>

        <div className="relative">
          <Foto
            src="/images/negocio/portada-ganado.jpg"
            alt="Ganado Nelore de la inversión"
            className="aspect-[4/5] w-full"
          />
          <div className="absolute -bottom-8 left-4 right-4 rounded-3xl border border-verde-suave bg-white p-6 shadow-xl md:-left-9 md:right-auto md:w-[380px]">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-xl font-bold md:text-2xl">
                {e.llena
                  ? "Cupos completos"
                  : `Quedan ${c.cuposDisponibles} de ${c.cuposTotal} cupos`}
              </p>
              <span className="shrink-0 text-sm text-texto-suave">
                {c.sorteo}
              </span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-panel-verde">
              <div
                className="h-full rounded-full bg-acento"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-texto-suave">
              {c.finca}
              {e.abierta && ` · ${c.cierraEn}`}
            </p>
            {e.nota && (
              <p className="mt-2 text-sm font-semibold text-dorado-texto">
                {e.nota}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// El tercer valor indica si el paso lleva a Play Store.
const PASOS: [string, string, boolean][] = [
  [
    "Descarga la app",
    "Crea tu cuenta y verifica tu identidad desde el teléfono.",
    true,
  ],
  [
    "Reserva tu cupo",
    "Firma el contrato y paga. La raza de tu animal sale por sorteo.",
    true,
  ],
  [
    "Míralo crecer",
    "Sigue el peso, las vacunas y las fotos de tu ganado.",
    false,
  ],
  [
    "Cobra",
    "Cuando se vende el ganado, cobras por QR o en moneda digital.",
    false,
  ],
];

export function AsiFunciona({ c }: { c: Convocatoria }) {
  const cobro = c.desglose.find((l) => l.clave === "cobro");
  const resto = c.desglose.filter((l) => l.clave !== "cobro");
  return (
    <section
      id="asi-funciona"
      className="scroll-mt-20 bg-verde-oscuro py-28 text-white"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          <div>
            <p className={`${ETIQUETA} text-acento`}>
              Cómo se calcula tu cobro
            </p>
            <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
              Así se reparte tu ganancia
            </h2>
            <p className="mt-4 max-w-lg text-lg text-verde-suave">
              Porcentajes estimados. Lo que se reparte es la ganancia de la
              venta.
            </p>

            <div className="mt-9 flex flex-col gap-3">
              <div className="flex justify-between text-sm text-verde-suave">
                <span>70 % para ti</span>
                <span>30 % comisión</span>
              </div>
              <div className="flex h-3.5 overflow-hidden rounded-full bg-[#2B5A44]">
                <div className="h-full w-[70%] bg-acento" />
                <div className="h-full w-[30%] bg-dorado" />
              </div>
              <p className="text-sm text-verde-suave">
                La comisión de 30 % solo se aplica si hay ganancia.
              </p>
            </div>

            <p className="mt-8 text-base">
              <b>Cómo cobras:</b> QR bancario o USDT. Tú eliges.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#2B5A44] bg-[#1B4A37] p-5 md:p-8">
            <ul>
              {resto.map((l) => (
                <li
                  key={l.clave}
                  className="flex items-center justify-between gap-4 border-t border-[#2B5A44] py-4 first:border-t-0"
                >
                  <div>
                    <p className="text-lg font-bold">{l.nombre}</p>
                    <p className="text-sm text-verde-suave">
                      {l.resumen}
                      {l.nota && ` · ${l.nota}`}
                    </p>
                  </div>
                  <p className="shrink-0 text-lg font-bold">{l.etiqueta}</p>
                </li>
              ))}
            </ul>
            {cobro && (
              <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl bg-acento p-5 text-verde-oscuro">
                <div>
                  <p className="text-lg font-bold">{cobro.nombre}</p>
                  <p className="text-sm">{cobro.resumen}</p>
                </div>
                <p className="text-3xl font-bold">{cobro.etiqueta}</p>
              </div>
            )}
          </div>
        </div>

        <ol className="mt-16 grid gap-5 md:grid-cols-4">
          {PASOS.map(([t, d, conEnlace], i) => {
            const clase =
              "block h-full rounded-3xl border border-verde-suave bg-white p-6 text-texto";
            const contenido = (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-verde font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{t}</h3>
                <p className="mt-1 text-texto-suave">{d}</p>
              </>
            );
            return (
              <li key={t}>
                {conEnlace && ENLACE_APP ? (
                  <a href={ENLACE_APP} className={clase}>
                    {contenido}
                  </a>
                ) : (
                  <div className={clase}>{contenido}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// Vaca plana en SVG, como en el prototipo.
function Vaca({ nombre, cuerpo }: { nombre: string; cuerpo: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width="150" height="103" viewBox="0 0 160 110" aria-hidden="true">
        <rect x="42" y="78" width="11" height="26" rx="5" fill="#103D2B" />
        <rect x="62" y="78" width="11" height="26" rx="5" fill="#103D2B" />
        <rect x="98" y="78" width="11" height="26" rx="5" fill="#103D2B" />
        <rect x="118" y="78" width="11" height="26" rx="5" fill="#103D2B" />
        <path
          d="M30 52 Q20 62 24 84"
          stroke="#103D2B"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse
          cx="80"
          cy="66"
          rx="48"
          ry="26"
          fill={cuerpo}
          stroke="#103D2B"
          strokeWidth="3"
        />
        <ellipse
          cx="112"
          cy="46"
          rx="12"
          ry="10"
          fill={cuerpo}
          stroke="#103D2B"
          strokeWidth="3"
        />
        <ellipse
          cx="124"
          cy="52"
          rx="16"
          ry="14"
          fill={cuerpo}
          stroke="#103D2B"
          strokeWidth="3"
        />
        <ellipse
          cx="136"
          cy="62"
          rx="9"
          ry="7"
          fill="#D7E6CF"
          stroke="#103D2B"
          strokeWidth="2"
        />
        <path
          d="M122 40 Q124 32 131 33"
          stroke="#103D2B"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="128" cy="48" r="2.2" fill="#103D2B" />
        <ellipse
          cx="88"
          cy="90"
          rx="7"
          ry="4"
          fill="#D7E6CF"
          stroke="#103D2B"
          strokeWidth="2"
        />
        <circle cx="66" cy="60" r="6" fill="#D7E6CF" />
        <circle cx="90" cy="72" r="4" fill="#D7E6CF" />
      </svg>
      <b className="text-base">{nombre}</b>
    </div>
  );
}

const CUERPOS = ["#FFFFFF", "#2F4A3B", "#B9C9BE"];

export function Ganado({ c }: { c: Convocatoria }) {
  const rasgos = [
    "Origen controlado",
    "Solo lo autorizado",
    "Tiempo mínimo",
    "Expediente completo",
  ];
  return (
    <section
      id="ganado"
      className="scroll-mt-20 bg-verde-oscuro py-28 text-white"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 md:grid-cols-2">
        <div className="relative h-[620px] overflow-hidden rounded-[28px]">
          <Image
            src="/images/negocio/toro.jpg"
            alt="Toro de la finca"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-verde-oscuro/80 to-transparent" />
          <span className="absolute left-6 top-6 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-texto">
            Apto para exportación
          </span>
          <b className="absolute bottom-7 left-7 text-3xl">Toros de engorde</b>
        </div>

        <div>
          <p className={`${ETIQUETA} text-acento`}>El ganado</p>
          <h2 className="mt-3 text-4xl font-bold leading-tight">
            {c.ganado.sexo} de {c.ganado.edad}, con peso estimado de{" "}
            {c.ganado.peso} kg.
          </h2>

          <div className="mt-9 grid grid-cols-3 gap-4 text-texto">
            <div className="rounded-3xl bg-panel-verde p-5 text-center">
              <span className="text-sm text-texto-suave">Sexo</span>
              <b className="mt-1 block text-2xl">{c.ganado.sexo}</b>
            </div>
            <div className="rounded-3xl bg-panel-verde p-5 text-center">
              <span className="text-sm text-texto-suave">Edad</span>
              <b className="mt-1 block text-2xl">{c.ganado.edad}</b>
            </div>
            <div className="rounded-3xl bg-panel-verde p-5 text-center">
              <span className="text-sm text-texto-suave">kg estimado</span>
              <b className="mt-1 block text-2xl">{c.ganado.peso}</b>
            </div>
          </div>

          <div className="mt-5 rounded-3xl bg-panel-verde p-6 text-texto">
            <div className="flex items-center justify-between">
              <b className="text-xl">Razas</b>
              <span className="rounded-full bg-dorado px-3.5 py-1.5 text-sm font-bold text-texto">
                Por sorteo
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-end justify-around gap-6">
              {c.razas.map((r, i) => (
                <Vaca key={r} nombre={r} cuerpo={CUERPOS[i % CUERPOS.length]} />
              ))}
            </div>
            <p className="mt-4 text-texto-suave">
              No eliges la raza. Tu animal sale por sorteo.
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-3">
            {rasgos.map((r) => (
              <li key={r} className="flex items-center gap-3 font-semibold">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-acento">
                  ✓
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Finca({ c }: { c: Convocatoria }) {
  const mapa = c.mapa
    ? `https://www.google.com/maps?q=${c.mapa.latitud},${c.mapa.longitud}`
    : null;
  return (
    <section id="finca" className="scroll-mt-20 bg-white py-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 md:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-[560px] overflow-hidden rounded-[28px]">
          <Image
            src="/images/negocio/finca.jpg"
            alt={`Vista de ${c.finca}`}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 55vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-verde-oscuro/80 to-transparent" />
          <div className="absolute left-6 top-6 flex flex-wrap gap-2">
            {c.estado !== "fincaNoHabilitada" && (
              <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-verde">
                Finca habilitada
              </span>
            )}
            {c.exportacion && (
              <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-texto">
                Apto para exportación
              </span>
            )}
            {mapa && (
              <a
                href={mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-white px-3.5 py-1 text-sm font-bold text-white hover:bg-white/10"
              >
                Ver mapa
              </a>
            )}
          </div>
          <div className="absolute bottom-7 left-7 text-white">
            <b className="block text-3xl leading-tight">{c.finca}</b>
            <span className="text-base text-verde-suave">{c.ubicacion}</span>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <p className={`${ETIQUETA} text-verde`}>La finca y la garantía</p>
          <h2 className="text-4xl font-bold leading-tight text-texto">
            Una finca habilitada, con garantía y contacto directo.
          </h2>

          <div className="flex flex-col gap-2 rounded-3xl bg-panel-verde p-7 text-texto">
            <span className="text-sm text-texto-suave">
              Garantía de la finca
            </span>
            <b className="text-3xl text-verde">{c.garantia}</b>
            <span className="text-sm text-texto-suave">
              Si hay un problema, se te devuelve la inversión.
            </span>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border border-verde-suave p-6 text-texto">
            <div className="flex justify-between">
              <span className="text-texto-suave">Teléfono</span>
              <b>{c.contacto.telefono}</b>
            </div>
            <div className="flex justify-between border-t border-verde-suave pt-3">
              <span className="text-texto-suave">WhatsApp</span>
              <b>{c.contacto.whatsapp}</b>
            </div>
            <div className="flex justify-between border-t border-verde-suave pt-3">
              <span className="text-texto-suave">Correo</span>
              <b>{c.contacto.correo}</b>
            </div>
          </div>

          <div className="rounded-3xl border border-verde-suave p-6 text-texto">
            <b className="text-lg">
              {c.documentos.length} documentos que podrás ver
            </b>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 font-semibold">
              {c.documentos.map((d) => (
                <li key={d}>✓ {d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const CONDICIONES = [
  [
    "Cómo funciona",
    "Compras cupos. Al confirmarse tu pago, recibes tu contrato firmado. Se compra, engorda y vende el ganado.",
  ],
  ["Cuándo cobras", "Después de la venta. Eliges Bs o USDT."],
  ["Si no se llenan los cupos", "Te devolvemos tu dinero en máximo 5 días."],
  [
    "Riesgos",
    "El ganado puede enfermar, perderse o morir. Tu ganancia es una estimación: puede ser menor o no haber. [Detalle por confirmar]",
  ],
  [
    "Retirar tu ganado",
    "Debes estar en la finca. Cuenta como venta: pagas la comisión y los gastos hasta ese día. El pago es fuera de la app.",
  ],
  [
    "Control",
    "Todo queda en la bitácora. Si algo está mal, puedes impugnar en 10 días. Una vez por registro.",
  ],
];

export function Condiciones() {
  return (
    <section
      id="condiciones"
      className="scroll-mt-20 bg-verde-oscuro py-28 text-white"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`${ETIQUETA} text-acento`}>Condiciones</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
              Lo que necesitas saber antes de invertir.
            </h2>
          </div>
          <span className="rounded-full bg-alerta-fondo px-4 py-1.5 text-sm font-bold text-texto">
            Borrador · por validar
          </span>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {CONDICIONES.map(([t, d]) => (
            <div
              key={t}
              className="rounded-3xl border border-[#2B5A44] bg-[#1B4A37] p-7"
            >
              <b className="text-xl">{t}</b>
              <p className="mt-3 text-verde-suave">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
