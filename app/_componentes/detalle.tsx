import type { ReactNode } from "react";
import type { Convocatoria } from "@/lib/api";
import { Encabezado } from "./encabezado";
import { Pie } from "./pie";

// Marco de las pantallas de detalle (/como-funciona, /seguridad, /ganado, /finca).
// En el celular muestra «Volver»; en la web, la barra con el menú.
export function Detalle({ c, children }: { c: Convocatoria; children: ReactNode }) {
  return (
    <>
      <Encabezado volver />
      <main className="flex-1 pb-6 md:pb-0">{children}</main>
      <Pie c={c} />
    </>
  );
}
