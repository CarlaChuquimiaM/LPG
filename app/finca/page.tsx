import type { Metadata } from "next";
import { obtenerConvocatoria } from "@/lib/api";
import { Detalle } from "../_componentes/detalle";
import { Finca } from "../_componentes/finca";

export const metadata: Metadata = { title: "La finca y su garantía" };

export default async function Pagina() {
  const c = await obtenerConvocatoria();
  return (
    <Detalle c={c}>
      <Finca c={c} />
    </Detalle>
  );
}
