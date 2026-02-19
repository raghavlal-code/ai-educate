import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { avatarPresets } from '@/data/avatars'
import { cn } from '@/lib/utils'
import type { AvatarMode } from '@/types/educate'

interface AvatarSelectorProps {
  selectedPresetId: string
  customPreview: string
  avatarMode: AvatarMode
  onSelectPreset: (id: string) => void
  onUploadCustom: (file: File, preview: string) => void
}

export function AvatarSelector({
  selectedPresetId,
  customPreview,
  avatarMode,
  onSelectPreset,
  onUploadCustom,
}: AvatarSelectorProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const preview = URL.createObjectURL(file)
      onUploadCustom(file, preview)
    }
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Choose Your Avatar</h3>
      <p className="text-sm text-muted-foreground">
        Select a preset avatar or upload your own image.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
        {avatarPresets.map((avatar) => (
          <motion.button
            key={avatar.id}
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectPreset(avatar.id)}
            className={cn(
              'flex flex-col items-center gap-2 p-2 rounded-xl transition-all cursor-pointer',
              avatarMode === 'preset' && selectedPresetId === avatar.id
                ? 'ring-2 ring-primary bg-primary/10'
                : 'hover:bg-white/5'
            )}
          >
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10">
              <img
                src={avatar.src}
                alt={avatar.label}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-muted-foreground">{avatar.label}</span>
          </motion.button>
        ))}

        {/* Custom upload button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex flex-col items-center gap-2 p-2 rounded-xl transition-all cursor-pointer',
            avatarMode === 'custom'
              ? 'ring-2 ring-primary bg-primary/10'
              : 'hover:bg-white/5'
          )}
        >
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-dashed border-white/20 flex items-center justify-center bg-white/5">
            {customPreview ? (
              <img
                src={customPreview}
                alt="Custom avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <Plus className="w-6 h-6 text-muted-foreground" />
            )}
          </div>
          <span className="text-xs text-muted-foreground">Upload</span>
        </motion.button>
      </div>
    </div>
  )
}
