import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

interface Props {
  message?: string
  onRetry?: () => void
}

export default function ErrorMessage({
  message = '오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
  onRetry,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-md mx-auto"
    >
      <div className="bg-red-50 border-2 border-red-200/60 rounded-2xl p-5 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="bg-red-500 rounded-full p-2">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-red-900 font-semibold mb-1.5 text-base sm:text-lg">
              오류 발생
            </h3>
            <p className="text-red-700 text-sm sm:text-base leading-relaxed">
              {message}
            </p>
            {onRetry && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRetry}
                className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold text-sm shadow-md transition-colors"
              >
                다시 시도
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
