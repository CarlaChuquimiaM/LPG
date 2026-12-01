import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Pie } from "@/app/_componentes/pie";
import { REDES, SECCIONES } from "@/lib/sitio";
import { convocatoriaDePrueba } from "../datos";

// Pie es un componente async del servidor: se espera su resultado y se renderiza.
async function renderPie() {
  const c = convocatoriaDePrueba({
    contacto: { telefono: "+591 7123 4567", whatsapp: "+591 7765-4321", correo: "hola@finca.bo" },
  });
  render(await Pie({ c }));
}

describe("Pie", () => {
  it("CON-04 - Teléfono del pie", async () => {
    await renderPie();
    expect(screen.getByRole("link", { name: "+591 7123 4567" })).toHaveAttribute("href", "tel:+59171234567");
  });

  it("CON-05 - WhatsApp del pie", async () => {
    await renderPie();
    expect(screen.getByRole("link", { name: "WhatsApp: +591 7765-4321" })).toHaveAttribute(
      "href",
      "https://wa.me/59177654321",
    );
  });

  it("CON-06 - Correo del pie", async () => {
    await renderPie();
    expect(screen.getByRole("link", { name: "hola@finca.bo" })).toHaveAttribute("href", "mailto:hola@finca.bo");
  });

  it("CON-07 - Secciones del pie", async () => {
    await renderPie();
    const nav = within(screen.getByRole("navigation", { name: "Secciones" }));
    for (const s of Object.values(SECCIONES)) {
      const hrefs = nav.getAllByRole("link", { name: s.menu }).map((a) => a.getAttribute("href"));
      expect(hrefs).toEqual([s.ruta, s.ancla]);
    }
  });

  it("CON-08 - Redes del pie", async () => {
    await renderPie();
    for (const r of REDES) {
      expect(screen.getByRole("link", { name: r.nombre })).toHaveAttribute("href", r.url);
    }
  });

  it("CON-09 - Año del copyright", async () => {
    await renderPie();
    expect(screen.getByText(new RegExp(`Copyright © ${new Date().getFullYear()}\\.`))).toBeInTheDocument();
  });
});
