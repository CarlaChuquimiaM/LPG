import { describe, expect, it } from "vitest";
import { describirEstado } from "@/lib/api";

describe("describirEstado", () => {
  it.each([
    ["conCupos", true, false, "Convocatoria abierta", ""],
    ["sinCupos", false, true, "Cupos completos", "Ya se tomaron todos los cupos. Espera la próxima."],
    ["cerrada", false, true, "Cerrada", "Esta convocatoria ya cerró. Espera la próxima."],
    [
      "garantiaBajoMinimo",
      false,
      false,
      "No disponible",
      "La garantía de la finca está bajo el mínimo. Por ahora no se puede invertir.",
    ],
    ["fincaNoHabilitada", false, false, "No disponible", "La finca no está habilitada por ahora. Vuelve pronto."],
  ] as const)("CON-01 - Texto de cada estado de la convocatoria · %s", (estado, abierta, llena, pill, nota) => {
    expect(describirEstado(estado)).toEqual({ abierta, llena, pill, nota });
  });
});
