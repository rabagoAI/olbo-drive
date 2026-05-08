import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 12, prefix: '+', suffix: '', label: 'Años de experiencia' },
  { value: 100, prefix: '', suffix: '%', label: 'Transparencia' },
  { value: null, prefix: 'EU', suffix: '', label: 'Stock propio Europa', display: 'EU' },
  { value: null, prefix: 'A+', suffix: '', label: 'Valoración clientes', display: 'A+' },
]

function Counter({ value, prefix, suffix, display, active }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active || value === null) return
    let start = 0
    const duration = 1500
    const step = 16
    const increment = value / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, step)
    return () => clearInterval(timer)
  }, [active, value])

  if (display) {
    return (
      <span className="font-display text-5xl lg:text-6xl text-orange tracking-wider">
        {display}
      </span>
    )
  }

  return (
    <span className="font-display text-5xl lg:text-6xl text-orange tracking-wider">
      {prefix}{active ? count : 0}{suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="bg-dark-2 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col items-center justify-center py-10 px-6 text-center relative
                ${i < stats.length - 1 ? 'border-r border-white/5' : ''}
                ${i >= 2 ? 'border-t border-white/5 lg:border-t-0' : ''}
              `}
            >
              <Counter {...stat} active={isInView} />
              <span className="mt-2 text-xs text-white/40 uppercase tracking-widest">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
