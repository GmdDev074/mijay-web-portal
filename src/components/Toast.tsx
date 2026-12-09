import { useUiStore } from '@/store/uiStore'
import { AnimatePresence, motion } from 'framer-motion'

export function Toast() {
  const toast = useUiStore((s) => s.toast)
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className={`fixed bottom-24 left-1/2 z-[80] max-w-[90vw] -translate-x-1/2 rounded-lg px-4 py-3 text-sm text-ivory shadow-lg md:bottom-8 ${
            toast.type === 'error' ? 'bg-wine' : 'bg-sage'
          }`}
          role="status"
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
