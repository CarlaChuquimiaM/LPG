import { obtenerConvocatoria } from "@/lib/api";
import { ComoFunciona } from "./_componentes/como-funciona";
import { Encabezado } from "./_componentes/encabezado";
import { Finca } from "./_componentes/finca";
import { Ganado } from "./_componentes/ganado";
import { Pie } from "./_componentes/pie";
import { Accesos, Portada, Resumen, TarjetaCupos } from "./_componentes/portada";
import { Seguridad } from "./_componentes/seguridad";
import { BotonInvertir } from "./_componentes/ui";

// La caché (cada 5 minutos) está en lib/api.ts con "use cache": con cacheComponents no se usa `revalidate`.
// Celular: portada + recuadros que abren cada sección en su ruta. Web: todas las secciones en una página.
export default async function Inicio() {
  const c = await obtenerConvocatoria();
  return (
    <>
      <Encabezado />
      <main className="flex-1">
        <Portada c={c} />

        <div className="flex flex-col gap-3.5 px-5 pt-11 md:hidden">
          <Accesos c={c} />
          <TarjetaCupos c={c} />
          <BotonInvertir className="w-full" />
        </div>

        <div className="hidden md:block">
          <Resumen c={c} />
          <ComoFunciona c={c} />
          <Seguridad c={c} />
          <Ganado c={c} />
          <Finca c={c} />
          <section className="bg-fondo py-24">
            <div className="mx-auto max-w-[560px]">
              <BotonInvertir className="w-full" />
            </div>
          </section>
        </div>
      </main>
      <Pie c={c} />
    </>
  );
}
