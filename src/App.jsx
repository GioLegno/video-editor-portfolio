import { Play, Mail, MessageCircle, Film, Sparkles } from "lucide-react";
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
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-red-600 selection:text-white pb-12">
      {/* 1. NAVBAR (Pestaña negra centrada pegada arriba) */}
      <header className="sticky top-0 z-40 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto bg-zinc-950 text-zinc-300 px-4 md:px-6 h-12 rounded-b-[5px] shadow-lg flex items-center gap-3 md:gap-5 text-sm font-medium">
          <a
            href="#"
            className="font-black tracking-tight text-white px-2 py-2 pr-4 border-r border-zinc-800"
          >
            MARIAN<span className="text-red-500">.EDIT</span>
          </a>
          <a
            href="#trabajos"
            className="px-3 py-2 rounded-[5px] hover:text-white transition-colors"
          >
            Trabajos
          </a>
          <a
            href="#servicios"
            className="px-3 py-2 rounded-[5px] hover:text-white transition-colors"
          >
            Servicios
          </a>
          <a
            href="#contacto"
            className="px-3 py-2 rounded-[5px] hover:text-white transition-colors"
          >
            Contacto
          </a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* 2. HERO DIVIDIDA */}
        <section className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Izquierda: Mensaje comercial (7 columnas) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="inline-flex items-center gap-2.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-zinc-500">
              <span className="w-2 h-2 bg-red-600" />
              Disponible para proyectos B2B
            </p>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.08]">
              Edición de video que{" "}
              <span className="text-red-600">retiene atención</span> y hace
              crecer marcas.
            </h1>

            <p className="text-lg text-zinc-600 max-w-xl leading-relaxed">
              Transformo material en bruto en piezas dinámicas para empresas,
              redes sociales y campañas publicitarias. Ritmo, color y sonido
              pensados para convertir.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <ArrowFillButton btnText="Pedir presupuesto" href="#contacto" />
              <ArrowFillButton btnText="Ver trabajos" href="#trabajos" />
            </div>
          </motion.div>

          {/* Derecha: Showreel (5 columnas) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative group aspect-video lg:aspect-[4/3] rounded-[5px] bg-zinc-950 overflow-hidden shadow-2xl border border-zinc-200 flex items-center justify-center cursor-pointer">
              {/* Etiqueta superior tipo cámara */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white text-[11px] font-mono px-2.5 py-1 rounded-[3px]">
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

        {/* 4. SERVICIOS (2 pilares con 2/3 texto + 1/3 imagen) */}
        <section id="servicios" className="py-16 border-t border-zinc-200">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-950">
              Un proceso simple para tu empresa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tarjeta 1: Edición Dinámica */}
            <div className="grid grid-cols-1 sm:grid-cols-3 rounded-[5px] bg-zinc-50 border border-zinc-200 overflow-hidden">
              <div className="sm:col-span-2 p-6 space-y-3 flex flex-col justify-center">
                <div className="w-10 h-10 rounded-[5px] bg-red-600 text-white flex items-center justify-center">
                  <Film className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-zinc-950">
                  Edición Dinámica
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Cortes precisos, ritmo visual y ganchos en los primeros 3
                  segundos para evitar que la audiencia deslice.
                </p>
              </div>
              <div className="sm:col-span-1 bg-zinc-200 min-h-[160px] sm:min-h-full">
                {/* Cuando te pase las fotos, cambias el src por "/servicios/edicion.jpg" */}
                <img
                  src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80"
                  alt="Edición dinámica en línea de tiempo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Tarjeta 2: Motion y Subtítulos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 rounded-[5px] bg-zinc-50 border border-zinc-200 overflow-hidden">
              <div className="sm:col-span-2 p-6 space-y-3 flex flex-col justify-center">
                <div className="w-10 h-10 rounded-[5px] bg-red-600 text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-zinc-950">
                  Motion y Subtítulos
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Gráficos en movimiento, subtítulos animados y diseño sonoro
                  profesional para destacar tu marca.
                </p>
              </div>
              <div className="sm:col-span-1 bg-zinc-200 min-h-[160px] sm:min-h-full">
                {/* Cuando te pase las fotos, cambias el src por "/servicios/motion.jpg" */}
                <img
                  src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80"
                  alt="Motion graphics y subtítulos"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. CONTACTO / FOOTER */}
        <footer
          id="contacto"
          className="my-12 rounded-[5px] bg-zinc-950 text-white p-8 md:p-14 text-center space-y-6"
        >
          <h2 className="text-3xl md:text-5xl font-black tracking-tight max-w-2xl mx-auto">
            ¿Listo para llevar tus videos al{" "}
            <span className="text-red-500">siguiente nivel</span>?
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Escribime con una breve idea de lo que necesitás y te respondo con
            una propuesta a medida.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://wa.me/5491100000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-[5px] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Escribir por WhatsApp
            </a>
            <a
              href="mailto:hola@marianedit.com"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-[5px] transition-colors"
            >
              <Mail className="w-5 h-5" />
              Enviar Correo
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}