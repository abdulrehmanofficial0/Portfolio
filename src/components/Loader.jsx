import { AnimatePresence, motion } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] bg-base-950 flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-12 h-12 rounded-full border-2 border-neon-blue/30 border-t-neon-blue"
            />
            <span className="font-mono text-xs tracking-[0.3em] text-ink-400 uppercase">
              Loading portfolio
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
