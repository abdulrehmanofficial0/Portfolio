import { AnimatePresence, motion } from 'framer-motion'
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className={`fixed top-24 left-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-2xl glass shadow-glass ${
            toast.type === 'error' ? 'text-red-400' : 'text-neon-teal'
          }`}
          role="status"
        >
          {toast.type === 'error' ? <FaExclamationCircle /> : <FaCheckCircle />}
          <span className="text-sm text-ink-200">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
