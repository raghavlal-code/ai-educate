import { motion } from 'framer-motion'
import { Rocket } from 'lucide-react'
import type { ProductType } from '@/types/educate'

interface PublishingOverlayProps {
  productType: ProductType
}

const messages: Record<ProductType, string> = {
  microlearn: 'Creating your AI MicroLearn\u2026',
  podcasts: 'Generating your AI Podcast\u2026',
  templates: 'Building your AI Presentation\u2026',
}

export function PublishingOverlay({ productType }: PublishingOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 rounded-full border-4 border-primary/30 border-t-primary"
          />
          <Rocket className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-lg font-semibold text-foreground">
            {messages[productType]}
          </p>
          <p className="text-sm text-muted-foreground">
            This will only take a moment
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
