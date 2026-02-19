import { useState } from 'react'
import { motion } from 'framer-motion'
import { FormHeader } from './FormHeader'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { FileUploadZone } from './FileUploadZone'
import type { TemplatesFormData } from '@/types/educate'

interface TemplatesFormProps {
  onComplete: (data: TemplatesFormData) => void
  onCancel: () => void
}

export function TemplatesForm({ onComplete, onCancel }: TemplatesFormProps) {
  const [presentationName, setPresentationName] = useState('')
  const [document, setDocument] = useState<File | null>(null)

  const isValid = presentationName.trim().length > 0

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return
    onComplete({
      presentationName: presentationName.trim(),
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
        title="Create AI Presentation"
        subtitle="Generate professional slides from your content with AI."
        onBack={onCancel}
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="presentation-name">Name of Presentation</Label>
            <Input
              id="presentation-name"
              value={presentationName}
              onChange={(e) => setPresentationName(e.target.value)}
              placeholder="e.g., Q4 Strategy Overview"
            />
          </div>

          <div className="space-y-2">
            <Label>Upload Document (optional)</Label>
            <FileUploadZone
              file={document}
              onFileSelect={setDocument}
              onFileRemove={() => setDocument(null)}
              accept=".pdf,.docx,.pptx,.txt"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={!isValid}>
            Create Presentation
          </Button>
        </div>
      </form>
    </motion.div>
  )
}
