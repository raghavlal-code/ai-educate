import { motion } from 'framer-motion'
import { Video, Podcast, Presentation } from 'lucide-react'
import { ProductCard } from './ProductCard'
import type { ProductType, ProductCardData } from '@/types/educate'

interface HomeScreenProps {
  onSelectProduct: (product: ProductType) => void
}

const products: ProductCardData[] = [
  {
    id: 'microlearn',
    title: 'AI MicroLearn',
    description: 'Create bite-sized video micro-courses powered by AI. Choose an avatar, define topics, and let AI do the heavy lifting.',
    icon: Video,
  },
  {
    id: 'podcasts',
    title: 'AI Podcasts',
    description: 'Transform your documents into engaging AI-generated podcast episodes. Just upload and go.',
    icon: Podcast,
  },
  {
    id: 'templates',
    title: 'AI Templates',
    description: 'Generate professional presentations from your content. Upload a document and get polished slides.',
    icon: Presentation,
  },
]

export function HomeScreen({ onSelectProduct }: HomeScreenProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8 md:mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
        >
          Create Your{' '}
          <span className="text-gradient-primary">AI Learning Tool</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          Build personalized e-learning experiences powered by AI.
          Choose a tool and start creating in minutes.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => onSelectProduct(product.id)}
            delay={0.2 + index * 0.1}
          />
        ))}
      </div>
    </div>
  )
}
