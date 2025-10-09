import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Message } from '../types'

interface Props {
  message: Message
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-3 sm:gap-4`}
    >
      {!isUser && (
        <motion.div
          className="flex-shrink-0"
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300 }}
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
      )}

      <div className={`max-w-[70%] sm:max-w-[75%] ${isUser ? 'order-first' : ''}`}>
        <motion.div
          whileHover={{ scale: isUser ? 1.01 : 1 }}
          className={`px-5 py-3.5 sm:px-6 sm:py-4 rounded-3xl shadow-lg ${
            isUser
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-blue-200/50'
              : 'bg-white text-gray-800 shadow-gray-200/80 border border-gray-100'
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
              {message.content}
            </p>
          ) : (
            <div className="prose prose-sm sm:prose-base max-w-none prose-headings:text-gray-900 prose-p:text-gray-800 prose-p:leading-relaxed prose-strong:text-gray-900 prose-ul:text-gray-800 prose-ol:text-gray-800 prose-li:text-gray-800 prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-800 prose-pre:text-gray-100">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </motion.div>

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="mt-3 space-y-2"
          >
            <p className="text-xs sm:text-sm text-gray-600 font-semibold flex items-center gap-1.5 px-1">
              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
              참고 문서 ({message.sources.length}개)
            </p>
            {message.sources.slice(0, 3).map((source, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * idx }}
                whileHover={{ scale: 1.02, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                className="text-xs sm:text-sm bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl p-3 sm:p-4 border border-gray-200/60 shadow-sm cursor-pointer transition-all"
              >
                <p className="font-semibold text-gray-800 mb-1.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  {source.source}
                </p>
                <p className="text-gray-600 line-clamp-2 leading-relaxed">
                  {source.content_preview}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}

        <p className="text-xs text-gray-400 mt-2.5 px-1 font-medium">
          {new Date(message.timestamp).toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      {isUser && (
        <motion.div
          className="flex-shrink-0"
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-lg"></div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm sm:text-base shadow-lg border-2 border-white relative z-10">
              나
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
