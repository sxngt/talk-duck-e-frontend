import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

interface Props {
  onSuggestedQuestion?: (question: string) => void
}

const SUGGESTED_QUESTIONS = [
  '김해시에서 제공하는 출산 지원금은 얼마인가요?',
  '육아휴직 급여는 어떻게 신청하나요?',
  '다자녀 가구를 위한 혜택은 무엇이 있나요?',
  '산후조리비 지원 대상과 금액을 알려주세요',
]

export default function EmptyState({ onSuggestedQuestion }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 px-4"
    >
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="mb-8"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-2xl"></div>
          <img
            src="/toduck-e.png"
            alt="토덕이"
            className="w-24 h-24 sm:w-32 sm:h-32 relative z-10 drop-shadow-2xl"
          />
        </div>
      </motion.div>

      <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-3">
        무엇을 도와드릴까요?
      </h2>
      <p className="text-gray-600 text-sm sm:text-base mb-8 text-center max-w-md">
        김해시 정부 지원사업에 대해 궁금한 점을 물어보세요.
        <br />
        토덕이가 친절하게 안내해드립니다.
      </p>

      {onSuggestedQuestion && (
        <div className="w-full max-w-2xl">
          <div className="flex items-center gap-2 mb-4 justify-center">
            <MessageCircle className="w-4 h-4 text-blue-500" />
            <p className="text-sm font-semibold text-gray-700">
              추천 질문을 눌러보세요
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SUGGESTED_QUESTIONS.map((question, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.02, boxShadow: '0 8px 16px rgba(59,130,246,0.2)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSuggestedQuestion(question)}
                className="text-left px-5 py-4 bg-gradient-to-br from-blue-50 to-sky-50 hover:from-blue-100 hover:to-sky-100 border-2 border-blue-200/60 rounded-2xl shadow-md transition-all text-sm sm:text-base text-gray-800 font-medium"
              >
                {question}
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
