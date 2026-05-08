import { motion } from 'framer-motion'

const items = [
  {
    number: '01',
    title: 'Stock propio',
    description: 'Vehículos en nuestras instalaciones listos para entrega. Sin intermediarios, sin esperas innecesarias. Lo que ves es lo que hay.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 22V12H15V22" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Servicio a concesionarios',
    description: 'Proveedor de confianza para la red de concesionarios. Volumen, flexibilidad y condiciones competitivas para profesionales del sector.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Transparencia total',
    description: 'Documentación completa, historial verificado y precios sin sorpresas. Nuestro modelo de negocio se basa en la confianza a largo plazo.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12L11 14L15 10" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Importación europea',
    description: 'Red de proveedores en toda Europa. Acceso a modelos exclusivos con legalización y homologación incluida para el mercado español.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12H22" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="#E8480A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function WhyUs() {
  return (
    <section id="porque" className="py-24 lg:py-32 bg-dark-2">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span
            className="text-[10px] uppercase tracking-[0.25em] text-orange border border-orange/30 px-3 py-1 inline-block mb-4"
            style={{ borderRadius: '2px' }}
          >
            Por qué OLBO
          </span>
          <h2 className="font-display text-4xl lg:text-6xl text-white tracking-wide">
            POR QUÉ{' '}
            <span className="text-orange">ELEGIRNOS</span>
          </h2>
        </motion.div>

        {/* Grid 2x2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 border border-white/5">
          {items.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative p-8 lg:p-10 group hover:bg-dark-2 transition-colors duration-300 overflow-hidden
                ${i % 2 === 0 ? 'border-r border-white/5' : ''}
                ${i < 2 ? 'border-b border-white/5' : ''}
              `}
            >
              {/* Número de fondo */}
              <span
                className="absolute top-4 right-6 font-display text-7xl lg:text-8xl text-orange/[0.06] leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                {item.number}
              </span>

              {/* Icono */}
              <div
                className="w-10 h-10 bg-dark border border-white/5 flex items-center justify-center mb-5 group-hover:border-orange/20 transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                {item.icon}
              </div>

              {/* Contenido */}
              <h3 className="font-display text-2xl lg:text-3xl text-white tracking-wide mb-3">
                {item.title.toUpperCase()}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
