import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function WhatsAppButton() {
  const [show, setShow] = useState(false)
  const [bubble, setBubble] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 1500)
    const t2 = setTimeout(() => setBubble(true), 3000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-2">
      {/* Chat bubble */}
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.3 }}
            className="bg-white text-[#022C22] text-sm font-medium px-4 py-2 rounded-2xl rounded-br-sm shadow-xl max-w-[200px] text-right relative"
          >
            ¡Escríbenos por WhatsApp! 🐾
            <button
              onClick={() => setBubble(false)}
              className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-400 hover:text-gray-600"
              aria-label="Cerrar"
            >
              <FaTimes size={8} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main button */}
      <AnimatePresence>
        {show && (
          <motion.a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] rounded-full shadow-lg shadow-green-900/50 flex items-center justify-center"
            aria-label="WhatsApp"
          >
            <FaWhatsapp className="text-white text-3xl" />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  )
}
