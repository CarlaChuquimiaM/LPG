
## Casos

| ID | Escenario | HU | Verifica | Resultado esperado | Prioridad |
|---|---|---|---|---|---|
| CON-01 | Texto de cada estado de la convocatoria | HU-05 | Frontend | Cada uno de los 5 estados (conCupos, sinCupos, cerrada, garantiaBajoMinimo, fincaNoHabilitada) devuelve si está abierta, si está llena, su pastilla y su aviso, con los mismos textos que la App 1 | P0 |
| CON-02 | Botón sin enlace de la app | HU-38 | Frontend | Sin `NEXT_PUBLIC_ENLACE_APP`, el botón grande y el de la barra muestran «App muy pronto» como aviso, sin enlace y sin «Quiero invertir» | P0 |
| CON-03 | Botón con enlace de la app | HU-38 | Frontend | Con `NEXT_PUBLIC_ENLACE_APP`, el botón dice «Quiero invertir» y lleva a ese enlace | P0 |
| CON-04 | Teléfono del pie | HU-05 | Frontend | El teléfono abre `tel:` con el número sin espacios | P1 |
| CON-05 | WhatsApp del pie | HU-05 | Frontend | WhatsApp abre `https://wa.me/` solo con los dígitos del número | P1 |
| CON-06 | Correo del pie | HU-05 | Frontend | El correo abre `mailto:` con la dirección de la convocatoria | P1 |
| CON-07 | Secciones del pie | HU-38 | Frontend | Las 4 secciones aparecen con su ruta (celular: `/como-funciona`, `/seguridad`, `/ganado`, `/finca`) y con su ancla (web: `/#…`) | P2 |
| CON-08 | Redes del pie | HU-38 | Frontend | Instagram, Facebook y LinkedIn aparecen con su enlace | P2 |
| CON-09 | Año del copyright | HU-38 | Frontend | El copyright lleva el año actual | P2 |
| CON-10 | Pastilla BLOCKCHAIN | HU-38 | Frontend | La pastilla «BLOCKCHAIN» aparece una sola vez, en la fila de la huella criptográfica | P2 |
| CON-11 | Contrato vacío cerrado al entrar | HU-05 | Frontend | Al abrir la sección Seguridad, el contrato vacío no se muestra | P2 |
| CON-12 | Ver el contrato vacío | HU-05 | Frontend | «Ver contrato» abre el contrato vacío «Sin firma», con «Descargar» desactivado | P1 |
| CON-13 | Cerrar el contrato vacío | HU-05 | Frontend | El contrato se cierra con «Cerrar» o tocando afuera; tocar dentro de la hoja no lo cierra | P2 |
| CON-14 | Portada del video | HU-38 | Frontend | Antes de reproducir se ve la portada con el título y la duración, sin el video | P1 |
| CON-15 | Reproducir el video | HU-38 | Frontend | Al tocar reproducir, la portada cambia por el video con su archivo y su portada | P1 |
| CON-16 | Video sin archivo todavía | HU-38 | Frontend | Si el video no tiene archivo (`url` null), se ve la portada sin botón de reproducir | P1 |
| CON-17 | Datos falsos sin API_URL | HU-05 | Frontend | Sin `API_URL`, `obtenerConvocatoria` devuelve la convocatoria de `datos-falsos/convocatoria.json` | P0 |
| CON-18 | Recuadros de secciones en el celular | HU-38 | Frontend | Los 4 recuadros del celular abren la ruta de cada sección, en orden | P1 |
| CON-19 | Cupos de la convocatoria abierta | HU-05 | Frontend | La tarjeta muestra «N de M» cupos y «De la convocatoria» | P0 |
| CON-20 | Aviso de cupos según el estado | HU-05 | Frontend | Con un estado que no es conCupos, la tarjeta muestra la pastilla y el aviso de ese estado | P0 |
| CON-21 | Datos del ganado y razas por sorteo | HU-05 | Frontend | Se ven el sexo, la edad, el peso, «Por sorteo» y todas las razas de la convocatoria | P1 |
| CON-22 | Ganado sin exportación | HU-05 | Frontend | Si la convocatoria no es apta para exportación, no se muestra ese recuadro | P1 |
| CON-23 | Datos de la finca | HU-05 | Frontend | Se ven la garantía, el contacto, la cantidad de documentos y «Ver mapa» con las coordenadas en Google Maps | P1 |
| CON-24 | Finca sin ubicación | HU-05 | Frontend | Si la convocatoria no tiene ubicación, no se muestra «Ver mapa» | P1 |
| CON-25 | Video de seguridad de la convocatoria | HU-38 | Frontend | La sección Seguridad usa el video de seguridad de la convocatoria, con su duración | P2 |

## Pruebas

| IT | Caso | Nivel | Tipo | Origen | Archivo | Resultado | Fecha | Evidencia |
|---|---|---|---|---|---|---|---|---|
| CON-01 - Texto de cada estado de la convocatoria · conCupos | CON-01 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/describir-estado.test.ts |  |  |  |
| CON-01 - Texto de cada estado de la convocatoria · sinCupos | CON-01 | UNITARIA | Borde | IA sugerida | pruebas/unitarias/describir-estado.test.ts |  |  |  |
| CON-01 - Texto de cada estado de la convocatoria · cerrada | CON-01 | UNITARIA | Borde | IA sugerida | pruebas/unitarias/describir-estado.test.ts |  |  |  |
| CON-01 - Texto de cada estado de la convocatoria · garantiaBajoMinimo | CON-01 | UNITARIA | Borde | IA sugerida | pruebas/unitarias/describir-estado.test.ts |  |  |  |
| CON-01 - Texto de cada estado de la convocatoria · fincaNoHabilitada | CON-01 | UNITARIA | Borde | IA sugerida | pruebas/unitarias/describir-estado.test.ts |  |  |  |
| CON-02 - Botón sin enlace de la app · versión grande | CON-02 | UNITARIA | Borde | IA sugerida | pruebas/unitarias/boton-invertir.test.tsx |  |  |  |
| CON-02 - Botón sin enlace de la app · versión de la barra | CON-02 | UNITARIA | Borde | IA sugerida | pruebas/unitarias/boton-invertir.test.tsx |  |  |  |
| CON-03 - Botón con enlace de la app | CON-03 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/boton-invertir.test.tsx |  |  |  |
| CON-04 - Teléfono del pie | CON-04 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/pie.test.tsx |  |  |  |
| CON-05 - WhatsApp del pie | CON-05 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/pie.test.tsx |  |  |  |
| CON-06 - Correo del pie | CON-06 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/pie.test.tsx |  |  |  |
| CON-07 - Secciones del pie | CON-07 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/pie.test.tsx |  |  |  |
| CON-08 - Redes del pie | CON-08 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/pie.test.tsx |  |  |  |
| CON-09 - Año del copyright | CON-09 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/pie.test.tsx |  |  |  |
| CON-10 - Pastilla BLOCKCHAIN | CON-10 | UNITARIA | Positiva | IA sugerida | pruebas/unitarias/seguridad.test.tsx |  |  |  |
| CON-11 - Contrato vacío cerrado al entrar | CON-11 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/contrato-modal.test.tsx |  |  |  |
| CON-12 - Ver el contrato vacío | CON-12 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/contrato-modal.test.tsx |  |  |  |
| CON-13 - Cerrar el contrato vacío · con Cerrar | CON-13 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/contrato-modal.test.tsx |  |  |  |
| CON-13 - Cerrar el contrato vacío · tocando afuera | CON-13 | INTEGRACION | Borde | IA sugerida | pruebas/integracion/contrato-modal.test.tsx |  |  |  |
| CON-14 - Portada del video | CON-14 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/video.test.tsx |  |  |  |
| CON-15 - Reproducir el video | CON-15 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/video.test.tsx |  |  |  |
| CON-16 - Video sin archivo todavía | CON-16 | INTEGRACION | Borde | IA sugerida | pruebas/integracion/video.test.tsx |  |  |  |
| CON-17 - Datos falsos sin API_URL | CON-17 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-18 - Recuadros de secciones en el celular | CON-18 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-19 - Cupos de la convocatoria abierta | CON-19 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-20 - Aviso de cupos según el estado · sinCupos | CON-20 | INTEGRACION | Negativa | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-20 - Aviso de cupos según el estado · cerrada | CON-20 | INTEGRACION | Negativa | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-20 - Aviso de cupos según el estado · garantiaBajoMinimo | CON-20 | INTEGRACION | Negativa | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-20 - Aviso de cupos según el estado · fincaNoHabilitada | CON-20 | INTEGRACION | Negativa | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-21 - Datos del ganado y razas por sorteo | CON-21 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-22 - Ganado sin exportación | CON-22 | INTEGRACION | Borde | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-23 - Datos de la finca | CON-23 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-24 - Finca sin ubicación | CON-24 | INTEGRACION | Borde | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
| CON-25 - Video de seguridad de la convocatoria | CON-25 | INTEGRACION | Positiva | IA sugerida | pruebas/integracion/convocatoria-en-pantalla.test.tsx |  |  |  |
