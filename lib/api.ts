// Capa de datos de la web. Hoy lee JSON falsos; mañana, el backend real.
// Para migrar: pon API_URL en .env.local (ej. https://api.midominio.bo) y listo.
// Las rutas son las mismas que usa la App 1 ([por confirmar] con el backend).
// Igual que en la App 1: la web solo muestra lo que manda el backend, no calcula dinero.

import { cacheLife } from "next/cache";

import convocatoriaFalsa from "@/datos-falsos/convocatoria.json";

export type EstadoConvocatoria =
  | "conCupos"
  | "sinCupos"
  | "cerrada"
  | "garantiaBajoMinimo"
  | "fincaNoHabilitada";

export type LineaDesglose = {
  clave: "venta" | "costos" | "comision" | "cobro";
  signo: "mas" | "menos" | "dolar";
  nombre: string;
  resumen: string;
  tipo: string;
  etiqueta: string;
  monto: string;
  nota?: string;
};

export type Convocatoria = {
  estado: EstadoConvocatoria;
  cuposTotal: number;
  cuposDisponibles: number;
  finca: string;
  ubicacion: string;
  mapa: { latitud: number; longitud: number } | null;
  sorteo: string;
  cierraEn: string;
  exportacion: boolean;
  comisionConversion: string | null;
  inviertes: string;
  rendimiento: string;
  plazo: string;
  cobroEstimado: string;
  desglose: LineaDesglose[];
  contacto: { telefono: string; whatsapp: string; correo: string };
  garantia: string;
  documentos: string[];
  razas: string[];
  ganado: { descripcion: string; sexo: string; edad: string; peso: string };
  // Rutas dentro de public/ (o URLs completas cuando las mande el backend).
  fotos: { portada: string; ganado: string; finca: string };
  videos: { asiFunciona: Video; seguridad: Video };
};

// `url` null = todavía no hay video: se muestra solo la portada, sin botón de reproducir.
export type Video = { url: string | null; duracion: string; portada: string };

const API_URL = process.env.API_URL;

// Con cacheComponents la caché va con "use cache": los datos se renuevan cada 5 minutos.
async function pedir<T>(ruta: string, falso: T): Promise<T> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  if (!API_URL) return falso; // modo datos falsos
  const r = await fetch(`${API_URL}${ruta}`);
  if (!r.ok) throw new Error(`Error ${r.status} en ${ruta}`);
  return (await r.json()) as T;
}

export function obtenerConvocatoria() {
  return pedir<Convocatoria>(
    "/convocatorias/actual/ficha",
    convocatoriaFalsa as Convocatoria,
  );
}

// Mismos textos que la App 1 (src/lib/negocio/convocatoria.ts, describirEstado).
export function describirEstado(estado: EstadoConvocatoria) {
  switch (estado) {
    case "conCupos":
      return { abierta: true, llena: false, pill: "Convocatoria abierta", nota: "" };
    case "sinCupos":
      return { abierta: false, llena: true, pill: "Cupos completos", nota: "Ya se tomaron todos los cupos. Espera la próxima." };
    case "cerrada":
      return { abierta: false, llena: true, pill: "Cerrada", nota: "Esta convocatoria ya cerró. Espera la próxima." };
    case "garantiaBajoMinimo":
      return { abierta: false, llena: false, pill: "No disponible", nota: "La garantía de la finca está bajo el mínimo. Por ahora no se puede invertir." };
    case "fincaNoHabilitada":
      return { abierta: false, llena: false, pill: "No disponible", nota: "La finca no está habilitada por ahora. Vuelve pronto." };
  }
}

// El año del pie. Con cacheComponents, `new Date()` debe ir en caché.
export async function anioActual() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
