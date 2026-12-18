import { ArrowRight } from "lucide-react";

export default function ArrowFillButton({
  btnText = "Pedir presupuesto",
  href = "#contacto",
  onClick,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative inline-flex items-center justify-between gap-4 overflow-hidden rounded-lg border border-zinc-950 bg-white pl-5 pr-2 py-2 text-sm font-semibold transition-colors duration-300 hover:border-red-600"
    >
      
      {/* Capa base: texto NEGRO que pasa rápido a BLANCO sincronizado con la ola */}
      <span className="relative z-10 text-zinc-950 transition-colors duration-150 group-hover:text-white">
        {btnText}
      </span>

      {/* Contenedor del círculo rojo y la flecha */}
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
        {/* Círculo rojo que se expande desde la derecha */}
        <span className="absolute inset-0 rounded-full bg-red-600 transition-transform duration-500 ease-out group-hover:scale-[20]" />

        {/* Flecha siempre blanca */}
        <ArrowRight className="relative z-10 h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}