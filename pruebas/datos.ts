import type { Convocatoria, EstadoConvocatoria } from "@/lib/api";
import convocatoria from "@/datos-falsos/convocatoria.json";

// La convocatoria de datos-falsos, con cambios para cada caso.
export function convocatoriaDePrueba(cambios: Partial<Convocatoria> = {}): Convocatoria {
  return { ...(convocatoria as Convocatoria), ...cambios };
}

export const ESTADOS: EstadoConvocatoria[] = [
  "conCupos",
  "sinCupos",
  "cerrada",
  "garantiaBajoMinimo",
  "fincaNoHabilitada",
];
