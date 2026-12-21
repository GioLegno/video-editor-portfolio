import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import VideoCard from "./videocards";

export default function PortfolioCarousel({ videos, categories }) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [page, setPage] = useState(0);
  const dropdownRef = useRef(null);

  // Cerrar el menú desplegable si hacés clic afuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredVideos =
    activeCategory === "Todos"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  const visibleCount = 3; // Cantidad visible por página
  const totalPages = Math.ceil(filteredVideos.length / visibleCount);
  const maxPage = Math.max(0, totalPages - 1);

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    setPage(0);
    setIsDropdownOpen(false);
  };

  const handlePrev = () => {
    setPage((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => Math.min(maxPage, prev + 1));
  };

  return (
    <section id="trabajos" className="py-16 border-t border-zinc-200">
      {/* Cabecera: Título + Dropdown de filtros + Flechitas */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
            Portafolio
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-950">
            Trabajos seleccionados
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Botón desplegable de filtros */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[5px] bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-sm font-semibold transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-red-600" />
              <span>{activeCategory}</span>
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 rounded-[5px] bg-white border border-zinc-200 shadow-xl py-2 z-30"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleSelectCategory(cat)}
                      className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-zinc-50 transition-colors cursor-pointer"
                    >
                      <span
                        className={
                          activeCategory === cat
                            ? "font-bold text-red-600"
                            : "text-zinc-700 font-medium"
                        }
                      >
                        {cat}
                      </span>
                      {activeCategory === cat && (
                        <Check className="w-4 h-4 text-red-600" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Botones de navegación (flechitas) */}
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={page === 0}
                aria-label="Anterior"
                className="w-10 h-10 rounded-[5px] border border-zinc-200 flex items-center justify-center text-zinc-900 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-900 disabled:hover:border-zinc-200 transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                disabled={page >= maxPage}
                aria-label="Siguiente"
                className="w-10 h-10 rounded-[5px] border border-zinc-200 flex items-center justify-center text-zinc-900 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-900 disabled:hover:border-zinc-200 transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Ventana del carrusel */}
      <div className="overflow-hidden -mx-3 py-2">
        {/* Se mueve el 100% del ancho por página (3 videos de golpe) */}
        <motion.div
          animate={{ x: `-${page * 100}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="flex"
        >
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="w-full md:w-1/3 shrink-0 px-3"
            >
              <VideoCard video={video} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Indicador sutil de posición abajo (1 puntito por cada grupo de 3) */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center gap-1.5">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setPage(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                page === idx ? "w-6 bg-red-600" : "w-1.5 bg-zinc-300"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}