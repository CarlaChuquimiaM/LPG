import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// ENLACE_APP se lee al cargar lib/sitio.ts: cada caso carga ui.tsx de nuevo con su variable de entorno.
async function cargarBoton(enlace: string) {
  vi.stubEnv("NEXT_PUBLIC_ENLACE_APP", enlace);
  vi.resetModules();
  return (await import("@/app/_componentes/ui")).BotonInvertir;
}

describe("BotonInvertir", () => {
  it("CON-02 - Botón sin enlace de la app · versión grande", async () => {
    const BotonInvertir = await cargarBoton("");
    render(<BotonInvertir />);
    expect(screen.getByText("App muy pronto")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText("Quiero invertir")).not.toBeInTheDocument();
  });

  it("CON-02 - Botón sin enlace de la app · versión de la barra", async () => {
    const BotonInvertir = await cargarBoton("");
    render(<BotonInvertir menu />);
    expect(screen.getByText("App muy pronto")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("CON-03 - Botón con enlace de la app", async () => {
    const BotonInvertir = await cargarBoton("https://play.google.com/store/apps/details?id=bo.bovinvest");
    render(<BotonInvertir />);
    expect(screen.getByRole("link", { name: "Quiero invertir" })).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=bo.bovinvest",
    );
    expect(screen.queryByText("App muy pronto")).not.toBeInTheDocument();
  });
});
