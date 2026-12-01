import type { Metadata } from "next";
import { obtenerConvocatoria } from "@/lib/api";
import { Detalle } from "../_componentes/detalle";
import { ComoFunciona } from "../_componentes/como-funciona";

export const metadata: Metadata = { title: "Cómo funciona" };

export default async function Pagina() {
  const c = await obtenerConvocatoria();
  return (
    <Detalle c={c}>
      <ComoFunciona c={c} />
    </Detalle>
  );
}
