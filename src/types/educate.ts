import type { ComponentType } from 'react'

export type ProductType = 'microlearn' | 'podcasts' | 'templates'

export type View = 'home' | 'microlearn' | 'podcasts' | 'templates'

export type AvatarMode = 'preset' | 'custom'

export interface MicroLearnFormData {
  avatarMode: AvatarMode
  avatarPresetId: string
  avatarCustomFile: File | null
  avatarCustomPreview: string
  skillArea: string
  numberOfVideos: number
  topics: string[]
}

export interface PodcastFormData {
  topicName: string
  document: File | null
  documentName: string
}

export interface TemplatesFormData {
  presentationName: string
  document: File | null
  documentName: string
}

export type FormData = MicroLearnFormData | PodcastFormData | TemplatesFormData

export interface ProductCardData {
  id: ProductType
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
}

export interface AvatarPreset {
  id: string
  src: string
  label: string
}
