import { obtenerConvocatoria, obtenerPreguntas } from "@/lib/api";
import {
  AsiFunciona,
  Descargar,
  Encabezado,
  Finca,
  Ganado,
  Pie,
  Portada,
  Preguntas,
  Seguridad,
} from "./_componentes/secciones";

// La caché (cada 5 minutos) está en lib/api.ts con "use cache": con cacheComponents no se usa `revalidate`.

export default async function Inicio() {
  const [convocatoria, preguntas] = await Promise.all([obtenerConvocatoria(), obtenerPreguntas()]);
  return (
    <>
      <Encabezado />
      <main className="flex-1">
        <Portada c={convocatoria} />
        <AsiFunciona c={convocatoria} />
        <Ganado c={convocatoria} />
        <Finca c={convocatoria} />
        <Seguridad c={convocatoria} />
        <Preguntas preguntas={preguntas} />
        <Descargar />
      </main>
      <Pie c={convocatoria} />
    </>
  );
}
