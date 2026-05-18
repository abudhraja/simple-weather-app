import { AlertCircle, X } from 'lucide-react'

interface Props {
  message: string
  onDismiss: () => void
}

export default function ErrorMessage({ message, onDismiss }: Props) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-red-700 w-full max-w-xl mx-auto">
      <AlertCircle className="shrink-0 mt-0.5" size={18} />
      <span className="flex-1 text-sm">{message}</span>
      <button onClick={onDismiss} className="shrink-0 hover:text-red-900 transition-colors" aria-label="Dismiss">
        <X size={16} />
      </button>
    </div>
  )
}
