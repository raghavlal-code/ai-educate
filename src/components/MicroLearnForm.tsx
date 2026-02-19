import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FormHeader } from './FormHeader'
import { AvatarSelector } from './AvatarSelector'
import { TopicTagInput } from './TopicTagInput'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
import type { MicroLearnFormData, AvatarMode } from '@/types/educate'

type Step = 'avatar' | 'details'

interface MicroLearnFormProps {
  onComplete: (data: MicroLearnFormData) => void
  onCancel: () => void
}

export function MicroLearnForm({ onComplete, onCancel }: MicroLearnFormProps) {
  const [step, setStep] = useState<Step>('avatar')

  // Avatar state
  const [avatarMode, setAvatarMode] = useState<AvatarMode>('preset')
  const [avatarPresetId, setAvatarPresetId] = useState('')
  const [avatarCustomFile, setAvatarCustomFile] = useState<File | null>(null)
  const [avatarCustomPreview, setAvatarCustomPreview] = useState('')

  // Details state
  const [skillArea, setSkillArea] = useState('')
  const [numberOfVideos, setNumberOfVideos] = useState(3)
  const [topics, setTopics] = useState<string[]>([])

  const hasAvatar = avatarMode === 'preset' ? !!avatarPresetId : !!avatarCustomFile
  const isDetailsValid = skillArea.trim().length > 0 && topics.length > 0

  const handlePresetSelect = (id: string) => {
    setAvatarMode('preset')
    setAvatarPresetId(id)
  }

  const handleCustomUpload = (file: File, preview: string) => {
    setAvatarMode('custom')
    setAvatarCustomFile(file)
    setAvatarCustomPreview(preview)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isDetailsValid) return
    onComplete({
      avatarMode,
      avatarPresetId,
      avatarCustomFile,
      avatarCustomPreview,
      skillArea: skillArea.trim(),
      numberOfVideos,
      topics,
    })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <FormHeader
        title="Create AI MicroLearn"
        subtitle="Build a bite-sized video micro-course with an AI avatar instructor."
        onBack={() => {
          if (step === 'details') {
            setStep('avatar')
          } else {
            onCancel()
          }
        }}
      />

      <AnimatePresence mode="wait">
        {step === 'avatar' && (
          <motion.div
            key="avatar"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
              <AvatarSelector
                selectedPresetId={avatarPresetId}
                customPreview={avatarCustomPreview}
                avatarMode={avatarMode}
                onSelectPreset={handlePresetSelect}
                onUploadCustom={handleCustomUpload}
              />
            </div>

            <div className="flex justify-end">
              <Button size="lg" onClick={() => setStep('details')} disabled={!hasAvatar}>
                Next
              </Button>
            </div>
          </motion.div>
        )}

        {step === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="skill-area">Skill Area</Label>
                  <Input
                    id="skill-area"
                    value={skillArea}
                    onChange={(e) => setSkillArea(e.target.value)}
                    placeholder="e.g., Python Programming, Digital Marketing"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="num-videos">Number of Videos</Label>
                  <select
                    id="num-videos"
                    value={numberOfVideos}
                    onChange={(e) => setNumberOfVideos(Number(e.target.value))}
                    className="flex h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background backdrop-blur-sm cursor-pointer"
                  >
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n} className="bg-card text-foreground">
                        {n} {n === 1 ? 'video' : 'videos'}
                      </option>
                    ))}
                  </select>
                </div>

                <TopicTagInput
                  topics={topics}
                  onTopicsChange={setTopics}
                  skillArea={skillArea}
                  numberOfVideos={numberOfVideos}
                />
              </div>

              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  variant="glass"
                  onClick={() => setStep('avatar')}
                >
                  Back to Avatar
                </Button>
                <Button type="submit" size="lg" disabled={!isDetailsValid}>
                  Create MicroLearn
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
