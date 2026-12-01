import Image from "next/image";
import { MARCA } from "@/lib/sitio";
import { Icono } from "./iconos";

// Logo: cuadrado verde con la vaca + el nombre. `oscuro` = sobre fondo verde oscuro.
export function Logo({ oscuro = false, className = "" }: { oscuro?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 font-bold ${className}`}>
      <span
        aria-hidden="true"
        className={`flex h-10 w-10 items-center justify-center rounded-[14px] ${
          oscuro ? "bg-acento text-verde-oscuro" : "bg-verde text-white"
        }`}
      >
        <Icono nombre="vaca" tam={22} />
      </span>
      {MARCA}
    </span>
  );
}

// Pastilla dorada con el candado de blockchain (public/images/marca/candado-blockchain.svg).
export function TransparenciaTotal({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex items-center gap-2 rounded-full bg-dorado py-1.5 pl-2.5 pr-4 text-[15px] font-bold text-verde-oscuro md:py-2 md:text-base ${className}`}
    >
      <Image src="/images/marca/candado-blockchain.svg" alt="" width={26} height={32} className="h-8 w-auto" />
      Transparencia total
    </span>
  );
}
