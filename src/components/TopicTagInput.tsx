import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, Loader2 } from 'lucide-react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { toast } from '@/hooks/use-toast'

interface TopicTagInputProps {
  topics: string[]
  onTopicsChange: (topics: string[]) => void
  skillArea: string
  numberOfVideos: number
}

export function TopicTagInput({
  topics,
  onTopicsChange,
  skillArea,
  numberOfVideos,
}: TopicTagInputProps) {
  const [inputValue, setInputValue] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addTopic = (topic: string) => {
    const trimmed = topic.trim()
    if (trimmed && !topics.includes(trimmed)) {
      onTopicsChange([...topics, trimmed])
    }
    setInputValue('')
  }

  const removeTopic = (index: number) => {
    onTopicsChange(topics.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      if (inputValue.trim()) addTopic(inputValue)
    }
    if (e.key === 'Backspace' && !inputValue && topics.length > 0) {
      removeTopic(topics.length - 1)
    }
  }

  const handleAIGenerate = async () => {
    if (!skillArea.trim()) {
      toast({
        title: 'Enter a skill area first',
        description: 'The AI needs a skill area to generate relevant topics.',
        variant: 'destructive',
      })
      return
    }

    setIsGenerating(true)
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const count = Math.min(numberOfVideos || 3, 8)
    const mockTopics = [
      `Introduction to ${skillArea}`,
      `Core Concepts of ${skillArea}`,
      `${skillArea} Fundamentals`,
      `Advanced ${skillArea} Techniques`,
      `${skillArea} Best Practices`,
      `Real-world ${skillArea} Applications`,
      `${skillArea} Case Studies`,
      `Mastering ${skillArea}`,
    ].slice(0, count)

    const newTopics = mockTopics.filter((t) => !topics.includes(t))
    onTopicsChange([...topics, ...newTopics])
    setIsGenerating(false)

    toast({
      title: 'Topics generated!',
      description: `Added ${newTopics.length} AI-suggested topics.`,
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label>Topics for Videos</Label>
        <Button
          type="button"
          variant="glass"
          size="sm"
          onClick={handleAIGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          AI Generate
        </Button>
      </div>

      <Input
        ref={inputRef}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a topic and press Enter..."
      />

      <AnimatePresence>
        {topics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2"
          >
            {topics.map((topic, index) => (
              <motion.div
                key={topic}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                layout
              >
                <Badge variant="secondary" className="gap-1 pr-1">
                  {topic}
                  <button
                    type="button"
                    onClick={() => removeTopic(index)}
                    className="ml-1 rounded-full p-0.5 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
