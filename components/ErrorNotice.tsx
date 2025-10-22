"use client"

import { AlertCircle } from "lucide-react"

interface ErrorNoticeProps {
  message: string
  onRetry: () => void
}

export default function ErrorNotice({ message, onRetry }: ErrorNoticeProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
        <AlertCircle size={32} className="text-red-600" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h3>
      <p className="text-sm text-gray-600 text-center max-w-md mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="h-11 px-6 rounded-xl bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
      >
        Retry
      </button>
    </div>
  )
}
