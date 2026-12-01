import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContratoModal } from "@/app/_componentes/contrato-modal";

async function abrir() {
  const usuario = userEvent.setup();
  render(<ContratoModal />);
  await usuario.click(screen.getByRole("button", { name: "Ver contrato" }));
  return usuario;
}

describe("ContratoModal", () => {
  it("CON-11 - Contrato vacío cerrado al entrar", () => {
    render(<ContratoModal />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("CON-12 - Ver el contrato vacío", async () => {
    await abrir();
    const dialogo = screen.getByRole("dialog", { name: "Contrato vacío" });
    expect(dialogo).toHaveTextContent("Sin firma");
    expect(screen.getByRole("button", { name: "Descargar" })).toBeDisabled();
  });

  it("CON-13 - Cerrar el contrato vacío · con Cerrar", async () => {
    const usuario = await abrir();
    await usuario.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("CON-13 - Cerrar el contrato vacío · tocando afuera", async () => {
    const usuario = await abrir();
    await usuario.click(screen.getByText("Sin firma"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await usuario.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
