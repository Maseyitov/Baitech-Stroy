import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'

/** «3 / 9» — номер текущего слайда выезжает снизу при смене */
export default function SlideCounter({ index, total, className }: { index: number; total: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline tabular-nums', className)} aria-label={`Слайд ${index + 1} из ${total}`}>
      <span className="relative inline-flex h-[1.2em] min-w-[0.65em] justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={index}
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="inline-block"
          >
            {index + 1}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="mx-[0.15em] opacity-70">/</span>
      <span className="text-[0.7em] opacity-80">{total}</span>
    </span>
  )
}
