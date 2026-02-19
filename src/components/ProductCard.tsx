import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { ProductCardData } from '@/types/educate'

interface ProductCardProps {
  product: ProductCardData
  onClick: () => void
  delay?: number
}

export function ProductCard({ product, onClick, delay = 0 }: ProductCardProps) {
  const Icon = product.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group cursor-pointer rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 transition-colors hover:bg-white/[0.08] hover:border-white/20"
    >
      <div className="flex flex-col gap-4">
        <div className="p-3 rounded-xl gradient-primary shadow-glow w-fit">
          <Icon className="w-6 h-6 text-primary-foreground" />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-foreground">{product.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-primary font-medium mt-2 group-hover:gap-3 transition-all">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  )
}
