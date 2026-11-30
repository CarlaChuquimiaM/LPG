import type { Convocatoria, Pregunta } from "@/lib/api";
import { anioActual, describirEstado } from "@/lib/api";
import { BotonDescarga, Check, Dato, Foto, Seccion } from "./ui";

const MENU = [
  ["#asi-funciona", "Así funciona"],
  ["#ganado", "El ganado"],
  ["#finca", "La finca"],
  ["#seguridad", "Seguridad"],
  ["#preguntas", "Preguntas"],
];

export function Encabezado() {
  return (
    <header className="sticky top-0 z-20 border-b border-verde-suave/60 bg-fondo/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2 font-bold text-verde">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/icon.png" alt="" className="h-8 w-8 rounded-lg" />
          Ganadería
        </a>
        <ul className="hidden gap-6 text-sm font-medium text-texto-suave md:flex">
          {MENU.map(([href, texto]) => (
            <li key={href}>
              <a href={href} className="hover:text-verde">
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#descargar"
          className="rounded-full bg-verde px-4 py-2 text-sm font-semibold text-white hover:bg-verde-oscuro"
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
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
      <div>
        <span className="inline-block rounded-full bg-panel-verde px-4 py-1.5 text-sm font-semibold text-verde">
          Inviertes {c.inviertes}
        </span>
        <h1 className="mt-5 text-5xl font-bold leading-tight md:text-6xl">
          Sé ganadero desde tu casa.
        </h1>
        <p className="mt-4 text-xl text-texto-suave">Míralo crecer, kilo a kilo.</p>

        <div className="mt-8 flex items-end gap-3">
          <span className="text-5xl font-bold text-dorado-texto">{c.rendimiento}</span>
          <span className="pb-1.5 text-texto-suave">
            {c.plazo}
            <br />
            <small>Estimado casi real</small>
          </span>
        </div>

        <div className="mt-8 rounded-3xl border border-verde-suave bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold">
              {e.llena ? "Cupos completos" : `Quedan ${c.cuposDisponibles} de ${c.cuposTotal} cupos`}
            </p>
            <span className="rounded-full bg-panel-verde px-3 py-1 text-xs font-semibold text-verde">
              {e.pill}
            </span>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-panel-verde">
            <div className="h-full rounded-full bg-verde" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-3 text-sm text-texto-suave">
            {c.finca} · {c.sorteo}
            {e.abierta && ` · ${c.cierraEn}`}
          </p>
          {e.nota && <p className="mt-2 text-sm font-semibold text-dorado-texto">{e.nota}</p>}
        </div>

        <div className="mt-8">
          <BotonDescarga />
        </div>
      </div>
      <Foto
        src="/images/negocio/portada-ganado.jpg"
        alt="Ganado Nelore de la inversión"
        className="aspect-[4/5] w-full"
      />
    </section>
  );
}

const PASOS = [
  ["Descarga la app", "Crea tu cuenta y verifica tu identidad desde el teléfono."],
  ["Reserva tu cupo", "Firma el contrato y paga. La raza de tu animal sale por sorteo."],
  ["Míralo crecer", "Sigue el peso, las vacunas y las fotos de tu ganado."],
  ["Cobra", "Cuando se vende el ganado, cobras por QR o en moneda digital."],
];

export function AsiFunciona({ c }: { c: Convocatoria }) {
  return (
    <Seccion
      id="asi-funciona"
      titulo="Así funciona"
      subtitulo="Tu inversión, paso a paso. Todos los montos son estimados."
    >
      <ol className="grid gap-5 md:grid-cols-4">
        {PASOS.map(([t, d], i) => (
          <li key={t} className="rounded-3xl border border-verde-suave bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-verde font-bold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-bold">{t}</h3>
            <p className="mt-1 text-texto-suave">{d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid items-center gap-6 rounded-3xl border border-verde-suave bg-panel-verde p-8 md:grid-cols-[1fr_auto_1fr]">
        <div>
          <p className="font-semibold text-texto-suave">Inviertes</p>
          <p className="text-4xl font-bold">{c.inviertes}</p>
        </div>
        <span className="text-3xl text-verde" aria-hidden>
          →
        </span>
        <div className="md:text-right">
          <p className="font-semibold text-texto-suave">Cobro estimado</p>
          <p className="text-4xl font-bold text-verde">{c.cobroEstimado}</p>
        </div>
      </div>

      <h3 className="mt-12 text-2xl font-bold">Lo que suma y lo que resta</h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {c.desglose.map((l) => (
          <li
            key={l.clave}
            className={`flex items-center justify-between gap-4 rounded-2xl border p-5 ${
              l.signo === "menos" ? "border-dorado/40 bg-[#fbf5e9]" : "border-verde-suave bg-white"
            }`}
          >
            <div className="flex items-center gap-4">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold ${
                  l.signo === "menos" ? "bg-dorado/20 text-dorado-texto" : "bg-panel-verde text-verde"
                }`}
              >
                {l.signo === "mas" ? "+" : l.signo === "menos" ? "−" : "$"}
              </span>
              <div>
                <p className="font-semibold">{l.nombre}</p>
                <p className="text-sm text-texto-suave">
                  {l.resumen}
                  {l.nota && ` · ${l.nota}`}
                </p>
              </div>
            </div>
            <p className="font-bold">{l.monto}</p>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}

export function Ganado({ c }: { c: Convocatoria }) {
  return (
    <Seccion id="ganado" titulo="El ganado" fondo="bg-white">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Foto src="/images/negocio/toro.jpg" alt="Toro de la finca" className="aspect-square w-full" />
        <div>
          <div className="grid grid-cols-2 gap-4">
            <Dato etiqueta="Sexo" valor={c.ganado.sexo} />
            <Dato etiqueta="Edad" valor={c.ganado.edad} />
            <Dato etiqueta="Peso (kg)" valor={c.ganado.peso} />
            <Dato etiqueta="Ganancia de peso" valor="3 kg / día" />
          </div>
          <div className="mt-6 rounded-3xl bg-panel-verde p-6">
            <p className="font-semibold">Razas de esta convocatoria</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.razas.map((r) => (
                <span key={r} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-verde">
                  {r}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-texto-suave">
              No eliges la raza: tu animal sale por sorteo.
            </p>
          </div>
        </div>
      </div>
    </Seccion>
  );
}

export function Finca({ c }: { c: Convocatoria }) {
  const mapa = c.mapa
    ? `https://www.google.com/maps?q=${c.mapa.latitud},${c.mapa.longitud}`
    : null;
  return (
    <Seccion id="finca" titulo={c.finca} subtitulo={c.ubicacion}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <Foto src="/images/negocio/finca.jpg" alt={`Vista de ${c.finca}`} className="aspect-[4/3] w-full" />
          <div className="mt-4 flex flex-wrap gap-2">
            {c.estado !== "fincaNoHabilitada" && (
              <span className="rounded-full bg-panel-verde px-4 py-1.5 text-sm font-semibold text-verde">
                Finca habilitada
              </span>
            )}
            {c.exportacion && (
              <span className="rounded-full bg-dorado/20 px-4 py-1.5 text-sm font-semibold text-dorado-texto">
                Apto para exportación
              </span>
            )}
            {mapa && (
              <a
                href={mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-verde px-4 py-1 text-sm font-semibold text-verde hover:bg-panel-verde"
              >
                Ver mapa
              </a>
            )}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold">Documentos de la finca</h3>
          <ul className="mt-5 grid gap-3">
            {c.documentos.map((d) => (
              <Check key={d}>{d}</Check>
            ))}
          </ul>
        </div>
      </div>
    </Seccion>
  );
}

const RIESGOS = [
  ["Muere", "Recibes al menos el 85 % de lo que costó."],
  ["Lo roban", "Recibes el 100 %."],
  ["Se pierde", "Recibes el 100 %."],
  ["Se enferma", "El gestor cubre los gastos del tratamiento."],
];

export function Seguridad({ c }: { c: Convocatoria }) {
  return (
    <Seccion
      id="seguridad"
      titulo="Seguridad del ganado"
      subtitulo="Si algo le pasa a tu animal, estás cubierto."
      fondo="bg-white"
    >
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="grid gap-4">
          {RIESGOS.map(([t, d]) => (
            <li key={t} className="flex items-center gap-4 rounded-2xl border border-verde-suave p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-panel-verde text-verde">
                🛡
              </span>
              <div>
                <p className="font-bold">Si {t.toLowerCase()}</p>
                <p className="text-texto-suave">{d}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          <Foto src="/images/negocio/video-seguridad.jpg" alt="Control del ganado en la finca" className="aspect-video w-full" />
          <p className="text-texto-suave">
            El gestor de la finca deja una garantía de {c.garantia}. Cada problema se registra con
            evidencia y puedes verlo desde la app.
          </p>
        </div>
      </div>
    </Seccion>
  );
}

export function Preguntas({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <Seccion id="preguntas" titulo="Preguntas frecuentes">
      <div className="grid gap-3">
        {preguntas.map((p) => (
          <details key={p.pregunta} className="group rounded-2xl border border-verde-suave bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
              {p.pregunta}
              <span className="text-verde transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-texto-suave">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}

export function Descargar() {
  return (
    <section id="descargar" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-verde px-8 py-14 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">Empieza a invertir desde tu teléfono</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          El registro, el pago y el seguimiento de tu ganado se hacen en la app.
        </p>
        <div className="mt-8">
          <BotonDescarga claro />
        </div>
      </div>
    </section>
  );
}

export async function Pie({ c }: { c: Convocatoria }) {
  const anio = await anioActual();
  return (
    <footer className="border-t border-verde-suave py-10 text-sm text-texto-suave">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
        <div>
          <p className="font-semibold text-texto">Contacto</p>
          <p className="mt-2">Teléfono: {c.contacto.telefono}</p>
          <p>
            WhatsApp:{" "}
            <a
              className="text-verde hover:underline"
              href={`https://wa.me/${c.contacto.whatsapp.replace(/\D/g, "")}`}
            >
              {c.contacto.whatsapp}
            </a>
          </p>
          <p>
            Correo:{" "}
            <a className="text-verde hover:underline" href={`mailto:${c.contacto.correo}`}>
              {c.contacto.correo}
            </a>
          </p>
        </div>
        {/* [por confirmar] Texto legal: pendiente de revisión. */}
        <p className="md:text-right">
          Los rendimientos y montos son estimados y no están garantizados. Dependen del peso final y
          del precio de venta del ganado. Lee el contrato antes de invertir.
          <br />© {anio}
        </p>
      </div>
    </footer>
  );
}
