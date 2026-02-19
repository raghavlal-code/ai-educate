import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, File, X } from 'lucide-react'
import { Button } from './ui/button'
import { toast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

interface FileUploadZoneProps {
  file: File | null
  onFileSelect: (file: File) => void
  onFileRemove: () => void
  accept?: string
  maxSizeMB?: number
}

export function FileUploadZone({
  file,
  onFileSelect,
  onFileRemove,
  accept = '.pdf,.docx,.pptx,.txt',
  maxSizeMB = 25,
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const dragCounter = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const validateAndSelect = useCallback(
    (f: File) => {
      if (maxSizeMB && f.size > maxSizeMB * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: `Maximum file size is ${maxSizeMB}MB`,
          variant: 'destructive',
        })
        return
      }

      const allowedExtensions = accept.split(',').map((ext) => ext.trim().toLowerCase())
      const fileExtension = '.' + f.name.split('.').pop()?.toLowerCase()
      if (allowedExtensions.length > 0 && !allowedExtensions.includes(fileExtension)) {
        toast({
          title: 'Invalid file type',
          description: `Accepted formats: ${accept}`,
          variant: 'destructive',
        })
        return
      }

      onFileSelect(f)
    },
    [accept, maxSizeMB, onFileSelect]
  )

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounter.current++
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounter.current--
    if (dragCounter.current === 0) setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    dragCounter.current = 0
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) validateAndSelect(droppedFile)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) validateAndSelect(selectedFile)
    if (inputRef.current) inputRef.current.value = ''
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleInputChange}
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={cn(
              'flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-colors',
              isDragging
                ? 'border-primary bg-primary/5'
                : 'border-white/20 hover:border-white/30 hover:bg-white/[0.02]'
            )}
          >
            <div className="p-3 rounded-full bg-white/5">
              <Upload className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-sm text-foreground font-medium">
                Drag and drop your file here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                or click to browse
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {accept.replace(/\./g, '').toUpperCase().replace(/,/g, ', ')} up to {maxSizeMB}MB
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="file-preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
          >
            <div className="p-2 rounded-lg gradient-primary">
              <File className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onFileRemove} className="shrink-0">
              <X className="w-4 h-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
