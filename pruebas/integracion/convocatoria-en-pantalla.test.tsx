import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Finca } from "@/app/_componentes/finca";
import { Ganado } from "@/app/_componentes/ganado";
import { Accesos, TarjetaCupos } from "@/app/_componentes/portada";
import { Seguridad } from "@/app/_componentes/seguridad";
import { describirEstado, obtenerConvocatoria } from "@/lib/api";
import { SECCIONES } from "@/lib/sitio";
import { ESTADOS, convocatoriaDePrueba } from "../datos";

// Integración: la capa de datos (sin API_URL lee datos-falsos) llega a cada sección de la página.
describe("Convocatoria en pantalla", () => {
  it("CON-17 - Datos falsos sin API_URL", async () => {
    expect(await obtenerConvocatoria()).toEqual(convocatoriaDePrueba());
  });

  it("CON-18 - Recuadros de secciones en el celular", async () => {
    render(<Accesos c={await obtenerConvocatoria()} />);
    const nav = within(screen.getByRole("navigation", { name: "Secciones" }));
    expect(nav.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([
      SECCIONES.asiFunciona.ruta,
      SECCIONES.seguridad.ruta,
      SECCIONES.ganado.ruta,
      SECCIONES.finca.ruta,
    ]);
  });

  it("CON-19 - Cupos de la convocatoria abierta", async () => {
    const c = await obtenerConvocatoria();
    render(<TarjetaCupos c={c} />);
    expect(screen.getByText(`${c.cuposDisponibles} de ${c.cuposTotal}`)).toBeInTheDocument();
    expect(screen.getByText("De la convocatoria")).toBeInTheDocument();
  });

  it.each(ESTADOS.filter((e) => e !== "conCupos"))("CON-20 - Aviso de cupos según el estado · %s", (estado) => {
    render(<TarjetaCupos c={convocatoriaDePrueba({ estado })} />);
    const e = describirEstado(estado);
    expect(screen.getByText(e.pill)).toBeInTheDocument();
    expect(screen.getByText(e.nota)).toBeInTheDocument();
  });

  it("CON-21 - Datos del ganado y razas por sorteo", async () => {
    const c = await obtenerConvocatoria();
    render(<Ganado c={c} />);
    expect(screen.getByRole("heading", { name: "Ganado en la finca" })).toBeInTheDocument();
    expect(screen.getByText(c.ganado.sexo)).toBeInTheDocument();
    expect(screen.getByText(c.ganado.edad)).toBeInTheDocument();
    expect(screen.getByText(c.ganado.peso)).toBeInTheDocument();
    expect(screen.getByText("Por sorteo")).toBeInTheDocument();
    for (const r of c.razas) expect(screen.getByText(r)).toBeInTheDocument();
  });

  it("CON-22 - Ganado sin exportación", () => {
    render(<Ganado c={convocatoriaDePrueba({ exportacion: false })} />);
    expect(screen.queryByText("Origen controlado")).not.toBeInTheDocument();
  });

  it("CON-23 - Datos de la finca", async () => {
    const c = await obtenerConvocatoria();
    render(<Finca c={c} />);
    expect(screen.getByText(c.garantia)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: c.contacto.correo })).toHaveAttribute("href", `mailto:${c.contacto.correo}`);
    expect(screen.getByText(`${c.documentos.length} documentos disponibles al registrarte`)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver mapa ›" })).toHaveAttribute(
      "href",
      `https://www.google.com/maps?q=${c.mapa!.latitud},${c.mapa!.longitud}`,
    );
  });

  it("CON-24 - Finca sin ubicación", () => {
    render(<Finca c={convocatoriaDePrueba({ mapa: null })} />);
    expect(screen.queryByRole("link", { name: "Ver mapa ›" })).not.toBeInTheDocument();
  });

  it("CON-25 - Video de seguridad de la convocatoria", async () => {
    const c = await obtenerConvocatoria();
    render(<Seguridad c={c} />);
    expect(
      screen.getByRole("button", { name: `Ver video: Seguridad · ${c.videos.seguridad.duracion}` }),
    ).toBeInTheDocument();
  });
});
