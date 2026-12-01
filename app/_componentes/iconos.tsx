import type { ReactNode } from "react";

// Íconos de trazo del prototipo (viewBox 24×24, color = currentColor).
const TRAZOS = {
  vaca: (
    <>
      <path d="M4 6l3 3M20 6l-3 3" />
      <path d="M7 9h10l1 6a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z" />
      <circle cx="10" cy="13" r=".6" />
      <circle cx="14" cy="13" r=".6" />
    </>
  ),
  billetera: (
    <>
      <path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M3 7l2-3h12v3M16 13h3" />
    </>
  ),
  documento: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M14 3v5h5M9 13h7M9 17h7" />
    </>
  ),
  planta: (
    <>
      <path d="M12 21V11" />
      <path d="M12 11c-3-4-6-4.5-8-2.5 2.5 3.5 5 4.5 8 2.5z" />
      <path d="M12 11c3-4 6-4.5 8-2.5-2.5 3.5-5 4.5-8 2.5z" />
      <path d="M5 21h14" />
    </>
  ),
  etiqueta: (
    <>
      <path d="M3 12V4h8l10 10-8 8z" />
      <circle cx="7.5" cy="8.5" r="1.5" />
    </>
  ),
  moneda: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M15 9.5c-.5-1-1.5-1.5-3-1.5-1.8 0-3 .9-3 2.2 0 3 6 1.5 6 4.2 0 1.3-1.2 2.2-3 2.2-1.5 0-2.6-.6-3-1.6" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14v7M14 20h3" />
    </>
  ),
  check: <path d="M5 12l5 5 9-10" />,
  escudo: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" />,
  escudoCheck: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  ubicacion: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  enVivo: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
    </>
  ),
  campana: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
  personas: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.3 3.4-5 6.5-5s5.7 1.7 6.5 5" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 15c1.2.7 2 2 2.5 4" />
    </>
  ),
  macho: (
    <>
      <circle cx="10" cy="14" r="5" />
      <path d="M14 10l6-6M15 4h5v5" />
    </>
  ),
  calendario: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  peso: (
    <>
      <path d="M6 8h12l2 12H4z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  dado: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="8.5" cy="8.5" r="1" />
      <circle cx="15.5" cy="15.5" r="1" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  mundo: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  telefono: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  mensaje: <path d="M4 5h16v11H9l-5 4z" />,
  correo: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  abajo: <path d="M6 9l6 6 6-6" />,
  atras: <path d="M15 6l-6 6 6 6" />,
} satisfies Record<string, ReactNode>;

export type NombreIcono = keyof typeof TRAZOS;

export function Icono({ nombre, tam = 24 }: { nombre: NombreIcono; tam?: number }) {
  return (
    <svg
      width={tam}
      height={tam}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {TRAZOS[nombre]}
    </svg>
  );
}

// Círculo de color con un ícono adentro. `clase` lleva tamaño, fondo y color.
export function IconoRedondo({
  nombre,
  clase = "h-11 w-11 bg-panel-verde text-verde",
  tam = 22,
}: {
  nombre: NombreIcono;
  clase?: string;
  tam?: number;
}) {
  return (
    <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full ${clase}`}>
      <Icono nombre={nombre} tam={tam} />
    </span>
  );
}

export function Play({ tam = 26 }: { tam?: number }) {
  return (
    <svg width={tam} height={tam} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}
