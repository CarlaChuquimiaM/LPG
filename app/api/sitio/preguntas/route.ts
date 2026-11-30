// Endpoint falso: http://localhost:3000/api/sitio/preguntas
import datos from "@/datos-falsos/preguntas.json";

export function GET() {
  return Response.json(datos);
}
