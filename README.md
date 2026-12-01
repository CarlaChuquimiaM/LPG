# BovInvest · Web

Página pública de BovInvest para atraer inversores. Muestra la convocatoria abierta (rendimiento, cupos, ganado, finca y garantía), explica cómo funciona y lleva a descargar la app. El registro, el pago y el seguimiento del ganado están en la app del teléfono, no en la web.

- **Web:** una sola página con todas las secciones.
- **Celular:** una portada con 4 recuadros que abren `/como-funciona`, `/seguridad`, `/ganado` y `/finca`.

Hecha con Next.js 16, React 19 y Tailwind CSS 4.

## Cómo correrla

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre http://localhost:3000.

## Variables de entorno

| Variable | Para qué |
|---|---|
| `API_URL` | Dirección del backend. Si no está definida, la web usa `datos-falsos/convocatoria.json`. |
| `NEXT_PUBLIC_ENLACE_APP` | Enlace de descarga de la app. Si está vacío, el botón muestra «App muy pronto». |
| `NEXT_PUBLIC_SITIO_URL` | Dominio público, para el sitemap y la vista previa al compartir. |

Para probar con el endpoint falso de `app/api/`, pon `API_URL=http://localhost:3000/api`.

## Comandos

| Comando | Para qué |
|---|---|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` · `pnpm start` | Compilar y correr en modo producción |
| `pnpm lint` | Lint |
| `pnpm exec tsc --noEmit` | Verificar tipos |
| `pnpm test` | Pruebas unitarias y de integración |

## Pruebas

Se usan Vitest y Testing Library.

- `pruebas/unitarias/` y `pruebas/integracion/`: las pruebas.
- `pruebas/matriz/CON/MATRIZ.md`: la matriz de casos. Cada prueba se titula `CON-NN - Escenario`.

## Carpetas

| Ruta | Contenido |
|---|---|
| `app/` | Páginas, rutas del celular y endpoint falso (`app/api/`) |
| `app/_componentes/` | Secciones y piezas de la página |
| `lib/api.ts` | Datos de la convocatoria (JSON falso o backend) |
| `lib/sitio.ts` | Datos fijos: marca, redes y secciones |
| `datos-falsos/` | Convocatoria de ejemplo |
| `public/images/`, `public/videos/` | Fotos y videos |

## Pendiente

- Endpoint público de la convocatoria en el backend.
- Enlaces reales de las redes (`lib/sitio.ts`).
- Revisión legal de los textos de rendimiento.
- Dominio.
