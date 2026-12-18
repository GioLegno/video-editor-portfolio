import { useState } from "react";
import { Play, ArrowUpRight, Mail, MessageCircle, Film, Sparkles, Clock } from "lucide-react";
import { motion } from "motion/react";
import FloatingLogos from "./components/floatings_logos";
import PortfolioCarousel from "./components/porfolio_carrusel";
import ArrowFillButton from "./components/ArrowFillButton";

// Datos de prueba para que veas cómo se ve la grilla funcionando.
// Cuando te pase sus links reales, solo editás este array.
const VIDEOS = [
  {
    id: 1,
    title: "Campaña Lanzamiento Verano",
    client: "SpencerCh",
    category: "Comerciales",
    format: "16:9",
    duration: "0:45",
  },
  {
    id: 2,
    title: "Reel Dinámico de Retención",
    client: "Remodeler Digital",
    category: "Reels",
    format: "9:16",
    duration: "0:32",
  },
  {
    id: 3,
    title: "Video Institucional Anual",
    client: "RHI",
    category: "Corporativo",
    format: "16:9",
    duration: "1:30",
  },
  {
    id: 4,
    title: "Ad de Conversión Meta",
    client: "DG",
    category: "Comerciales",
    format: "9:16",
    duration: "0:25",
  },
  {
    id: 5,
    title: "Edición para YouTube",
    client: "YI",
    category: "Reels",
    format: "16:9",
    duration: "0:58",
  },
  {
    id: 6,
    title: "Aftermovie Evento Empresarial",
    client: "SpencerCh",
    category: "Corporativo",
    format: "16:9",
    duration: "1:15",
  },
];

const CATEGORIES = ["Todos", "Reels", "Comerciales", "Corporativo"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredVideos =
    activeCategory === "Todos"
      ? VIDEOS
      : VIDEOS.filter((video) => video.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-red-600 selection:text-white pb-28">
      
     
      {/* 1. NAVBAR (Pestaña negra centrada pegada arriba) */}
      <header className="sticky top-0 z-40 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto bg-zinc-950 text-zinc-300 px-6 md:px-10 h-12 rounded-b-2xl shadow-lg flex items-center gap-6 md:gap-9 text-sm font-medium">
          <a
            href="#"
            className="font-black tracking-tight text-white pr-4 border-r border-zinc-800"
          >
            MARIAN<span className="text-red-500">.EDIT</span>
          </a>
          <a href="#trabajos" className="hover:text-white transition-colors">
            Trabajos
          </a>
          <a href="#servicios" className="hover:text-white transition-colors">
            Servicios
          </a>
          <a href="#contacto" className="hover:text-white transition-colors">
            Contacto
          </a>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-6">
        
        {/* 2. HERO DIVIDIDA */}
        <section className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Izquierda: Mensaje comercial (7 columnas) */}
          {/* Izquierda: Mensaje comercial (7 columnas) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Etiqueta minimalista sin cápsula rosada */}
            <p className="inline-flex items-center gap-2.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-zinc-500">
              <span className="w-2 h-2 bg-red-600" />
              Disponible para proyectos B2B
            </p>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.08]">
              Edición de video que <span className="text-red-600">retiene atención</span> y hace crecer marcas.
            </h1>

            <p className="text-lg text-zinc-600 max-w-xl leading-relaxed">
              Transformo material en bruto en piezas dinámicas para empresas, redes sociales y campañas publicitarias. Ritmo, color y sonido pensados para convertir.
            </p>

            
            {/* Botones limpios: rounded-lg, principal sólido + secundario con borde */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
           <ArrowFillButton btnText="Pedir presupuesto" href="#contacto" variant="primary" />
           <ArrowFillButton btnText="Ver trabajos" href="#trabajos" variant="secondary" />
          </div>
          </motion.div>

          {/* Derecha: Showreel (5 columnas) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative group aspect-video lg:aspect-[4/3] rounded-2xl bg-zinc-950 overflow-hidden shadow-2xl border border-zinc-200 flex items-center justify-center cursor-pointer">
              {/* Etiqueta superior tipo cámara */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white text-[11px] font-mono px-2.5 py-1 rounded">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                SHOWREEL 2026
              </div>

              {/* Botón Play central */}
              <div className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/40 group-hover:scale-110 transition-transform duration-300">
                <Play className="w-7 h-7 fill-white ml-1" />
              </div>

              {/* Texto inferior */}
              <p className="absolute bottom-4 text-xs text-zinc-400 font-medium tracking-wide">
                Reproducir compilado (0:45)
              </p>
            </div>
          </motion.div>

        </section>

        <FloatingLogos />

        {/* 3. CARRUSEL DE TRABAJOS CON FILTRO DESPLEGABLE */}
        <PortfolioCarousel videos={VIDEOS} categories={CATEGORIES} />

        {/* 4. SERVICIOS (3 pilares simples) */}
        <section id="servicios" className="py-16 border-t border-zinc-200">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
              Qué ofrezco
            </p>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-950">
              Un proceso simple para tu empresa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center">
                <Film className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-zinc-950">Edición Dinámica</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Cortes precisos, ritmo visual y ganchos en los primeros 3 segundos para evitar que la audiencia deslice.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-zinc-950">Motion y Subtítulos</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Gráficos en movimiento, subtítulos animados y diseño sonoro profesional para destacar tu marca.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-zinc-950">Entregas Puntuales</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Me enviás el material en bruto por Drive y recibís los videos listos para publicar en tiempo y forma.
              </p>
            </div>
          </div>
        </section>

        {/* 5. CONTACTO / FOOTER */}
        <footer id="contacto" className="my-12 rounded-3xl bg-zinc-950 text-white p-8 md:p-14 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight max-w-2xl mx-auto">
            ¿Listo para llevar tus videos al <span className="text-red-500">siguiente nivel</span>?
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Escribime con una breve idea de lo que necesitás y te respondo con una propuesta a medida.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://wa.me/5491100000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Escribir por WhatsApp
            </a>
            <a
              href="mailto:hola@marianedit.com"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <Mail className="w-5 h-5" />
              Enviar Correo
            </a>
          </div>
        </footer>

      </main>

      {/* CÁPSULA FLOTANTE ROJA CON LOGOS BLANCOS */}
      <FloatingLogos />
    </div>
  );
}