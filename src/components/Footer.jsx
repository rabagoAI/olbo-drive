import { motion } from 'framer-motion'

const footerLinks = [
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Privacidad', href: '#' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-2 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Línea superior */}
        <div className="py-10 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8">

          {/* Logo + tagline */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-0 mb-2">
              <span className="font-display text-2xl tracking-widest text-white">OLBO</span>
              <span className="font-display text-2xl text-orange">.</span>
              <span className="font-display text-2xl tracking-widest text-white">DRIVE</span>
            </div>
            <p className="text-white/30 text-xs uppercase tracking-widest">
              Importación premium con stock propio
            </p>
          </div>

          {/* Links centro */}
          <nav>
            <ul className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/30 hover:text-white text-xs uppercase tracking-widest transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Redes / web */}
          <div className="flex items-center gap-3">
            <a
              href="https://olbodrive.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-orange text-xs uppercase tracking-widest transition-colors duration-200"
            >
              olbodrive.com
            </a>
            <span className="text-white/10">·</span>
            <a
              href="mailto:info@olbodrive.com"
              className="text-white/20 hover:text-orange text-xs uppercase tracking-widest transition-colors duration-200"
            >
              info@olbodrive.com
            </a>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="py-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/15 text-xs uppercase tracking-widest">
            &copy; {year} OLBO DRIVE · Todos los derechos reservados
          </p>
          <p className="text-white/10 text-xs">
            Diseño y desarrollo web
          </p>
        </div>
      </div>
    </footer>
  )
}
