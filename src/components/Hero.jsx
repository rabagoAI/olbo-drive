import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-dark">

      {/* Video de fondo */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay degradado para garantizar legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/70 to-dark/40 pointer-events-none" />

      {/* Overlay degradado inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-dark to-transparent pointer-events-none" />

      {/* Grid animado sobre el video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <svg
          className="absolute inset-0 w-full h-[200%] grid-lines opacity-[0.025]"
          xmlns="http://www.w3.org/2000/svg"
          style={{ top: '-50%' }}
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Texto gigante de fondo */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="font-display text-[22vw] text-white leading-none"
          style={{ opacity: '0.03', letterSpacing: '0.15em' }}
        >
          PREMIUM
        </span>
      </div>

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">

        {/* Badge */}
        <motion.div {...fadeUp(0.1)} className="mb-8">
          <span
            className="inline-flex items-center gap-2 border border-orange/40 text-orange/90 text-xs uppercase tracking-[0.2em] px-4 py-2"
            style={{ borderRadius: '2px' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange inline-block" />
            Importación premium · Stock propio
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          {...fadeUp(0.25)}
          className="font-display text-6xl sm:text-7xl lg:text-[9rem] leading-none tracking-tight text-white mb-6"
        >
          NUEVA ERA EN{' '}
          <br className="hidden sm:block" />
          <span className="text-orange">IMPORTACIÓN</span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          {...fadeUp(0.4)}
          className="text-white/60 text-base lg:text-lg max-w-xl leading-relaxed mb-10"
        >
          Vehículos premium importados con transparencia total. Socio de referencia
          para concesionarios y particulares exigentes.
        </motion.p>

        {/* Botones */}
        <motion.div
          {...fadeUp(0.55)}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#catalogo"
            className="inline-block bg-orange hover:bg-orange-light text-white font-semibold uppercase tracking-widest text-sm px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 text-center"
            style={{ borderRadius: '2px' }}
          >
            Ver catálogo
          </a>
          <a
            href="#contacto"
            className="inline-block border border-white/20 hover:border-white/50 text-white font-semibold uppercase tracking-widest text-sm px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 text-center"
            style={{ borderRadius: '2px' }}
          >
            Cuéntanos qué buscas
          </a>
        </motion.div>

        {/* Línea decorativa */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
          className="mt-16 h-px bg-gradient-to-r from-orange/50 via-white/10 to-transparent origin-left max-w-2xl"
        />
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/30 text-xs uppercase tracking-widest">Scroll</span>
        <div className="scroll-indicator">
          <svg width="20" height="30" viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="18" height="28" rx="9" stroke="white" strokeOpacity="0.2" strokeWidth="1"/>
            <rect x="9" y="5" width="2" height="6" rx="1" fill="#E8480A"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
