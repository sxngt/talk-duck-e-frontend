import { motion } from 'framer-motion'

export default function LoadingIndicator() {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <motion.div
        className="flex-shrink-0"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-lg"></div>
          <img
            src="/toduck-e.png"
            alt="토덕이"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-50 to-sky-100 p-1.5 shadow-lg border-2 border-white relative z-10"
          />
        </div>
      </motion.div>

      <div className="bg-white rounded-3xl px-5 py-4 sm:px-6 sm:py-5 shadow-lg border border-gray-100">
        <div className="flex items-center gap-2">
          <motion.div
            className="flex gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2.5 h-2.5 bg-blue-500 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
          <span className="text-sm text-gray-600 font-medium ml-1">
            답변 작성 중...
          </span>
        </div>
      </div>
    </div>
  )
}
