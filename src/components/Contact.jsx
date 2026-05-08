import { useState } from 'react'
import { motion } from 'framer-motion'

const vehicleTypes = [
  'SUV / Todoterreno',
  'Berlina premium',
  'Deportivo',
  'Pick-up',
  'Monovolumen',
  'Otro',
]

const contactInfo = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M14 10.667c0 .244-.054.484-.162.718-.107.234-.259.453-.455.657-.325.357-.682.536-1.059.536-.27 0-.56-.068-.869-.207a8.577 8.577 0 01-.87-.503 13.526 13.526 0 01-.833-.638 13.31 13.31 0 01-.832-.832 13.526 13.526 0 01-.638-.833 8.372 8.372 0 01-.502-.869c-.14-.31-.208-.6-.208-.87 0-.262.064-.514.194-.745.129-.232.316-.442.558-.63L9.6 5.36a.654.654 0 01.36-.107c.13 0 .252.036.365.108.113.071.21.167.29.286l1.02 1.526c.08.12.14.247.18.383.04.137.06.266.06.388 0 .15-.04.3-.12.449-.08.148-.192.3-.337.453l-.455.47a.317.317 0 00-.093.228c0 .046.008.089.024.13.016.04.032.073.048.097.128.234.275.457.44.67.17.214.348.425.534.634.187.209.382.406.587.593.205.187.428.363.67.528.027.016.062.032.105.048a.387.387 0 00.133.024.325.325 0 00.234-.1l.456-.456c.157-.157.31-.273.46-.348.15-.075.3-.113.453-.113.121 0 .247.021.378.064.13.042.257.104.378.184l1.545 1.033c.12.08.213.175.278.284.064.11.097.229.097.358z" stroke="white" strokeOpacity="0.8" strokeWidth="1" strokeMiterlimit="10"/>
      </svg>
    ),
    label: 'Teléfono',
    value: '+34 600 000 000',
    href: 'tel:+34600000000',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2.667 2.667h10.666c.737 0 1.334.597 1.334 1.333v8c0 .736-.597 1.333-1.334 1.333H2.667c-.737 0-1.334-.597-1.334-1.333V4c0-.736.597-1.333 1.334-1.333z" stroke="white" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.667 4L8 8.667 1.333 4" stroke="white" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Email',
    value: 'info@olbodrive.com',
    href: 'mailto:info@olbodrive.com',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M14 6.667c0 4.666-6 8.666-6 8.666S2 11.333 2 6.667a6 6 0 1112 0z" stroke="white" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 8.667A2 2 0 108 4.667a2 2 0 000 4z" stroke="white" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Web',
    value: 'olbodrive.com',
    href: 'https://olbodrive.com',
  },
]

const inputClass = `w-full bg-[#1E1E1E] border border-white/[0.08] text-white text-sm px-4 py-3
  placeholder:text-white/20 focus:border-orange transition-colors duration-200`
const inputStyle = { borderRadius: '2px', outline: 'none' }

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    vehicleType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simula envío (sin backend)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

          {/* Columna izquierda */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="text-[10px] uppercase tracking-[0.25em] text-orange border border-orange/30 px-3 py-1 inline-block mb-5"
              style={{ borderRadius: '2px' }}
            >
              Contáctanos
            </span>
            <h2 className="font-display text-4xl lg:text-6xl text-white tracking-wide mb-5">
              HABLEMOS DE{' '}
              <span className="text-orange">TU PRÓXIMO</span>{' '}
              VEHÍCULO
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-sm">
              Seas concesionario o particular, nuestro equipo está listo para
              encontrar el vehículo que buscas o gestionar tu próxima importación.
            </p>

            {/* Datos de contacto */}
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-9 h-9 bg-orange/10 border border-orange/20 flex items-center justify-center flex-shrink-0 group-hover:bg-orange/20 transition-colors duration-200"
                    style={{ borderRadius: '2px' }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <span className="text-white/30 text-[10px] uppercase tracking-wider block">
                      {info.label}
                    </span>
                    <span className="text-white/70 text-sm group-hover:text-white transition-colors duration-200">
                      {info.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Columna derecha — formulario */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="h-full flex flex-col items-center justify-center gap-5 bg-dark-2 border border-white/5 p-10 text-center"
                style={{ borderRadius: '2px', minHeight: '400px' }}
              >
                <div
                  className="w-14 h-14 bg-orange/10 border border-orange/30 flex items-center justify-center"
                  style={{ borderRadius: '2px' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="#E8480A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-3xl text-white tracking-wide mb-2">
                    SOLICITUD ENVIADA
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    Nos pondremos en contacto contigo en menos de 24 horas.
                    <br />Gracias por confiar en OLBO DRIVE.
                  </p>
                </div>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', vehicleType: '', message: '' }) }}
                  className="text-orange/60 hover:text-orange text-xs uppercase tracking-widest transition-colors"
                >
                  Enviar otra solicitud →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/30 text-[10px] uppercase tracking-wider block mb-1.5">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Tu nombre"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="text-white/30 text-[10px] uppercase tracking-wider block mb-1.5">
                      Empresa / Concesionario
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Opcional"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/30 text-[10px] uppercase tracking-wider block mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label className="text-white/30 text-[10px] uppercase tracking-wider block mb-1.5">
                    Tipo de vehículo
                  </label>
                  <select
                    name="vehicleType"
                    value={form.vehicleType}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                    style={{ ...inputStyle, appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4L6 8L10 4' stroke='white' stroke-opacity='0.3' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                  >
                    <option value="" disabled>Selecciona una categoría</option>
                    {vehicleTypes.map((v) => (
                      <option key={v} value={v} className="bg-dark-3">{v}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-white/30 text-[10px] uppercase tracking-wider block mb-1.5">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos qué buscas: modelo, presupuesto, plazos..."
                    rows={4}
                    className={inputClass}
                    style={{ ...inputStyle, resize: 'none' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange hover:bg-orange-light disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold uppercase tracking-widest text-sm py-4 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 mt-2"
                  style={{ borderRadius: '2px' }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
                        <path d="M8 2a6 6 0 016 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    'Enviar solicitud →'
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
