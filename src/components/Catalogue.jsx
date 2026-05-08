import { motion } from 'framer-motion'

const vehicles = [
  {
    id: 1,
    brand: 'Cadillac',
    model: 'Escalade 600',
    year: 2023,
    hp: 420,
    km: '106.000',
    transmission: 'Automático',
    status: 'Próximamente',
    statusColor: 'gold',
    video: '/videos/Cadillac.mp4',
    gradient: null,
  },
  {
    id: 2,
    brand: 'Volkswagen',
    model: 'Atlas Cross SEL',
    year: 2021,
    hp: 276,
    km: '73.566',
    transmission: 'Automático',
    status: 'Próximamente',
    statusColor: 'gold',
    video: '/videos/Volkswagen.mp4',
    gradient: null,
  },
]

function VehicleCard({ vehicle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative overflow-hidden border border-white/5 cursor-pointer h-[400px]"
      style={{ borderRadius: '2px' }}
    >
      {/* Fondo: video o gradiente */}
      {vehicle.video ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ opacity: 0.6 }}
        >
          <source src={vehicle.video} type="video/mp4" />
        </video>
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${vehicle.gradient}`} />
      )}

      {/* Overlay oscuro base */}
      <div className="absolute inset-0 bg-dark/40" />

      {/* Overlay degradado inferior para specs */}
      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-dark/95 via-dark/60 to-transparent" />

      {/* Overlay hover naranja */}
      <div className="absolute inset-0 bg-orange/0 group-hover:bg-orange/5 transition-all duration-500" />

      {/* Contenido */}
      <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col justify-between">
        <div>
          {/* Badge estado */}
          <span
            className={`inline-block text-[10px] uppercase tracking-[0.2em] px-3 py-1 mb-4 font-semibold
              ${vehicle.statusColor === 'gold'
                ? 'border border-gold/40 text-gold bg-black/20'
                : 'border border-orange/40 text-orange bg-black/20'
              }
            `}
            style={{ borderRadius: '2px' }}
          >
            {vehicle.status}
          </span>

          {/* Marca */}
          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
            {vehicle.brand}
          </p>

          {/* Modelo */}
          <h3 className="font-display text-3xl lg:text-4xl tracking-wider text-white leading-tight">
            {vehicle.model.toUpperCase()}
          </h3>
        </div>

        {/* Specs */}
        <div>
          <div className="w-full h-px bg-white/10 mb-4" />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Spec label="Año" value={vehicle.year} />
            <Spec label="Potencia" value={`${vehicle.hp} CV`} />
            <Spec label="Kilometraje" value={`${vehicle.km} km`} />
            <Spec label="Transmisión" value={vehicle.transmission} />
          </div>
        </div>
      </div>

      {/* Flecha esquina */}
      <div className="absolute top-4 right-4 lg:top-6 lg:right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0">
        <div
          className="w-8 h-8 bg-orange flex items-center justify-center"
          style={{ borderRadius: '2px' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 12L12 2M12 2H5M12 2V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

function ProximoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="group relative overflow-hidden border border-white/5 cursor-pointer h-[400px]"
      style={{ borderRadius: '2px' }}
    >
      {/* Video de fondo */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ opacity: 0.5 }}
      >
        <source src="/videos/proximo-vehiculo.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-dark/50" />
      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent" />
      <div className="absolute inset-0 bg-orange/0 group-hover:bg-orange/5 transition-all duration-500" />

      {/* Contenido centrado */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4 p-8">
        <div
          className="w-10 h-10 border border-white/15 group-hover:border-orange/50 flex items-center justify-center transition-all duration-300 group-hover:bg-orange/10"
          style={{ borderRadius: '2px' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1V13M1 7H13" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="text-center">
          <p className="text-white/30 text-[10px] uppercase tracking-[0.25em] mb-1">
            Próximo vehículo
          </p>
          <p className="text-white/15 text-xs uppercase tracking-wider">
            Incorporación inminente
          </p>
        </div>
        <a
          href="#contacto"
          className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-orange text-[10px] uppercase tracking-widest border border-orange/30 px-4 py-2 hover:bg-orange/10"
          style={{ borderRadius: '2px' }}
        >
          Reservar plaza →
        </a>
      </div>
    </motion.div>
  )
}

function Spec({ label, value }) {
  return (
    <div>
      <span className="text-white/30 text-[10px] uppercase tracking-wider block">{label}</span>
      <span className="text-white/80 text-xs font-medium">{value}</span>
    </div>
  )
}

export default function Catalogue() {
  return (
    <section id="catalogo" className="py-24 lg:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header sección */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="text-[10px] uppercase tracking-[0.25em] text-orange border border-orange/30 px-3 py-1"
                style={{ borderRadius: '2px' }}
              >
                Stock actual
              </span>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl text-white tracking-wide">
              CATÁLOGO
            </h2>
          </div>
          <a
            href="#contacto"
            className="hidden sm:flex items-center gap-2 text-white/40 hover:text-orange text-sm uppercase tracking-widest transition-colors duration-200"
          >
            Ver todo el catálogo
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Grid 3 columnas iguales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {vehicles.map((vehicle, i) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={i} />
          ))}
          <ProximoCard />
        </div>

        {/* Link mobile */}
        <div className="mt-6 flex sm:hidden justify-end">
          <a
            href="#contacto"
            className="flex items-center gap-2 text-white/40 hover:text-orange text-sm uppercase tracking-widest transition-colors duration-200"
          >
            Ver todo el catálogo
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
