import { useState } from 'react'
import { motion } from 'framer-motion'
import { FormHeader } from './FormHeader'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { FileUploadZone } from './FileUploadZone'
import type { PodcastFormData } from '@/types/educate'

interface PodcastFormProps {
  onComplete: (data: PodcastFormData) => void
  onCancel: () => void
}

export function PodcastForm({ onComplete, onCancel }: PodcastFormProps) {
  const [topicName, setTopicName] = useState('')
  const [document, setDocument] = useState<File | null>(null)

  const isValid = topicName.trim().length > 0

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return
    onComplete({
      topicName: topicName.trim(),
      document,
      documentName: document?.name || '',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-xl mx-auto"
    >
      <FormHeader
        title="Create AI Podcast"
        subtitle="Transform your content into an engaging AI-generated podcast episode."
        onBack={onCancel}
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="podcast-topic">Name of Topic</Label>
            <Input
              id="podcast-topic"
              value={topicName}
              onChange={(e) => setTopicName(e.target.value)}
              placeholder="e.g., Introduction to Machine Learning"
            />
          </div>

          <div className="space-y-2">
            <Label>Upload Document (optional)</Label>
            <FileUploadZone
              file={document}
              onFileSelect={setDocument}
              onFileRemove={() => setDocument(null)}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={!isValid}>
            Create Podcast
          </Button>
        </div>
      </form>
    </motion.div>
  )
}
