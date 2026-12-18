const CLIENT_LOGOS = [
  { name: "SpencerCh", src: "/logos/Logo_01_SpencerCh.png" },
  { name: "DG", src: "/logos/Logo_02_DG.png" },
  { name: "RHI", src: "/logos/Logo_03_RHI.png" },
  { name: "YI", src: "/logos/Logo_04_YI.png" },
  { name: "Remodeler Digital", src: "/logos/Logo_05_Remodeler Digital.png" },
];

export default function FloatingLogos() {
  return (
    <div className="py-10 flex flex-col items-center gap-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">
        Confiaron en mi edición
      </p>
      <div className="w-full flex flex-wrap items-center justify-center gap-10 md:gap-16">
        {CLIENT_LOGOS.map((logo) => (
          <img
            key={logo.name}
            src={logo.src}
            alt={logo.name}
            className="h-11 md:h-14 w-auto object-contain brightness-0 contrast-200 opacity-100 hover:scale-105 transition-transform duration-200"
          />
        ))}
      </div>
    </div>
  );
}