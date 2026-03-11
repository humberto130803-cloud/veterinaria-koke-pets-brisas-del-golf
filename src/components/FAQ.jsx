import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function FAQItem({ q, a, isOpen, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-[#059669]/20 rounded-xl overflow-hidden"
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 p-5 text-left bg-[#065F46]/30 hover:bg-[#065F46]/50 transition-colors duration-200"
      >
        <span className="text-white font-semibold text-sm md:text-base pr-4" style={{ fontFamily: 'var(--font-heading)' }}>
          {q}
        </span>
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#D97706]/20 flex items-center justify-center text-[#D97706]">
          {isOpen ? <FaMinus size={10} /> : <FaPlus size={10} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-5 pb-5 pt-2 text-white/65 text-sm leading-relaxed bg-[#065F46]/20">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faq" className="bg-[#011F17] py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#34D399] text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Preguntas frecuentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Resolvemos tus{' '}
            <span className="text-[#D97706]">dudas</span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onClick={() => toggle(i)}
              index={i}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-white/50 text-sm mb-4">¿Tienes otra pregunta?</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#34D399] hover:text-white border border-[#34D399]/40 hover:bg-[#34D399]/10 font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-200"
          >
            Pregúntanos por WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
