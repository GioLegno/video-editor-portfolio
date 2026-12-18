import { useRef } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function VideoCard({ video }) {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {}); // Evita errores si el navegador aún está cargando
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Vuelve al segundo 0 al sacar el mouse
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group cursor-pointer"
    >
      {/* Contenedor con zoom suave (group-hover:scale-[1.03]) */}
      <div className="relative aspect-video rounded-xl bg-zinc-950 overflow-hidden mb-3 flex items-center justify-center border border-zinc-200 transition-transform duration-300 group-hover:scale-[1.03] group-hover:shadow-xl">
        
        {/* Si el video tiene URL real, se renderiza acá */}
        {video.videoUrl ? (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.thumbnail} // Imagen de portada mientras no hay hover
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
        ) : null}

        {/* Botón Play central: se oculta suavemente al pasar el mouse */}
        <div className="absolute w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300 pointer-events-none">
          <Play className="w-5 h-5 fill-white ml-0.5" />
        </div>

        {/* Duración y formato */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-[11px] font-mono text-zinc-300 pointer-events-none">
          <span className="bg-black/70 px-2 py-0.5 rounded">{video.format}</span>
          <span className="bg-black/70 px-2 py-0.5 rounded">{video.duration}</span>
        </div>
      </div>

      {/* Info debajo de la tarjeta */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-zinc-950 group-hover:text-red-600 transition-colors">
            {video.title}
          </h3>
          <p className="text-sm text-zinc-500">
            {video.client} · {video.category}
          </p>
        </div>
        <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-red-600 transition-colors mt-1" />
      </div>
    </motion.article>
  );
}