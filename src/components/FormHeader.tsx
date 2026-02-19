import { ArrowLeft } from 'lucide-react'
import { Button } from './ui/button'

interface FormHeaderProps {
  title: string
  subtitle?: string
  onBack: () => void
}

export function FormHeader({ title, subtitle, onBack }: FormHeaderProps) {
  return (
    <div className="mb-8">
      <Button variant="glass" size="sm" onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back
      </Button>
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{title}</h2>
      {subtitle && (
        <p className="text-muted-foreground mt-2">{subtitle}</p>
      )}
    </div>
  )
}
