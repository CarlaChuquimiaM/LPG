// Datos fijos del sitio: no dependen de la convocatoria.

export const MARCA = "BovInvest";

// Enlace de descarga de la app (Play Store o APK). Vacío = «App muy pronto».
export const ENLACE_APP = process.env.NEXT_PUBLIC_ENLACE_APP || "";

// [por confirmar] Las cuentas reales de redes.
export const REDES = [
  { nombre: "Instagram", url: "#" },
  { nombre: "Facebook", url: "#" },
  { nombre: "LinkedIn", url: "#" },
];

// Secciones de la página. En el celular cada una abre su propia ruta.
export const SECCIONES = {
  asiFunciona: { ruta: "/como-funciona", ancla: "/#asi-funciona", menu: "Cómo funciona" },
  seguridad: { ruta: "/seguridad", ancla: "/#seguridad", menu: "Seguridad" },
  ganado: { ruta: "/ganado", ancla: "/#ganado", menu: "El ganado" },
  finca: { ruta: "/finca", ancla: "/#finca", menu: "La finca" },
} as const;
