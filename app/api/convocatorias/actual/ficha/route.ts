// Endpoint falso para probar a mano: http://localhost:3000/api/convocatorias/actual/ficha
// Para que la página lo use: API_URL=http://localhost:3000/api en .env.local.
// Bórralo cuando exista el endpoint real del backend.
import datos from "@/datos-falsos/convocatoria.json";

export function GET() {
  return Response.json(datos);
}
