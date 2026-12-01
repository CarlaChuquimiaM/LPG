import type { Metadata } from "next";
import { obtenerConvocatoria } from "@/lib/api";
import { Detalle } from "../_componentes/detalle";
import { Seguridad } from "../_componentes/seguridad";

export const metadata: Metadata = { title: "Por qué es más seguro" };

export default async function Pagina() {
  const c = await obtenerConvocatoria();
  return (
    <Detalle c={c}>
      <Seguridad c={c} />
    </Detalle>
  );
}
