import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CosmicBackground } from '@/components/CosmicBackground'
import { HomeScreen } from '@/components/HomeScreen'
import { MicroLearnForm } from '@/components/MicroLearnForm'
import { PodcastForm } from '@/components/PodcastForm'
import { TemplatesForm } from '@/components/TemplatesForm'
import { PublishingOverlay } from '@/components/PublishingOverlay'
import { toast } from '@/hooks/use-toast'
import type { View, ProductType, FormData } from '@/types/educate'

const successMessages: Record<ProductType, { title: string; description: string }> = {
  microlearn: {
    title: 'AI MicroLearn created successfully!',
    description: 'Your micro-course is ready for learners.',
  },
  podcasts: {
    title: 'AI Podcast generated successfully!',
    description: 'Your podcast episode is ready to share.',
  },
  templates: {
    title: 'AI Presentation built successfully!',
    description: 'Your slides are ready to download.',
  },
}

export default function Index() {
  const [currentView, setCurrentView] = useState<View>('home')
  const [activeProduct, setActiveProduct] = useState<ProductType>('microlearn')
  const [isPublishing, setIsPublishing] = useState(false)

  const handleSelectProduct = (product: ProductType) => {
    setActiveProduct(product)
    setCurrentView(product)
  }

  const handleFormComplete = (_data: FormData) => {
    setIsPublishing(true)
    setTimeout(() => {
      setIsPublishing(false)
      toast(successMessages[activeProduct])
      setCurrentView('home')
    }, 2500)
  }

  const handleCancel = () => {
    setCurrentView('home')
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <CosmicBackground />

      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {currentView !== 'home' && (
              <Button
                variant="glass"
                size="sm"
                onClick={() => {
                  setCurrentView('home')
                }}
              >
                Home
              </Button>
            )}

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl gradient-primary shadow-glow">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">AI Educate</span>
            </div>
          </div>
        </div>
      </header>

      {/* Publishing overlay */}
      <AnimatePresence>
        {isPublishing && <PublishingOverlay productType={activeProduct} />}
      </AnimatePresence>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <HomeScreen
              key="home"
              onSelectProduct={handleSelectProduct}
            />
          )}

          {currentView === 'microlearn' && (
            <MicroLearnForm
              key="microlearn"
              onComplete={handleFormComplete}
              onCancel={handleCancel}
            />
          )}

          {currentView === 'podcasts' && (
            <PodcastForm
              key="podcasts"
              onComplete={handleFormComplete}
              onCancel={handleCancel}
            />
          )}

          {currentView === 'templates' && (
            <TemplatesForm
              key="templates"
              onComplete={handleFormComplete}
              onCancel={handleCancel}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
