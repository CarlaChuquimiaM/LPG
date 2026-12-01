import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Seguridad } from "@/app/_componentes/seguridad";
import { convocatoriaDePrueba } from "../datos";

describe("Seguridad", () => {
  it("CON-10 - Pastilla BLOCKCHAIN", () => {
    render(<Seguridad c={convocatoriaDePrueba()} />);
    const filas = screen.getAllByRole("listitem");
    expect(filas[0]).toHaveTextContent(/huella criptográfica/);
    expect(filas[0]).toHaveTextContent("BLOCKCHAIN");
    expect(screen.getAllByText("BLOCKCHAIN")).toHaveLength(1);
  });
});
