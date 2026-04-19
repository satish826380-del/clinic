import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-navy-dark"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-6 h-16 w-16 rounded-full border-2 border-gold/30 border-t-gold animate-spin"
            />
            <h2 className="font-display text-3xl text-white">
              Vita<span className="text-gold italic">Care</span>
            </h2>
            <p className="mt-2 text-sm tracking-[0.4em] text-gold/70">LOADING EXCELLENCE</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
