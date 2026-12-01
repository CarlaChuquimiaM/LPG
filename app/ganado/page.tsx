import type { Metadata } from "next";
import { obtenerConvocatoria } from "@/lib/api";
import { Detalle } from "../_componentes/detalle";
import { Ganado } from "../_componentes/ganado";

export const metadata: Metadata = { title: "El ganado" };

export default async function Pagina() {
  const c = await obtenerConvocatoria();
  return (
    <Detalle c={c}>
      <Ganado c={c} />
    </Detalle>
  );
}
