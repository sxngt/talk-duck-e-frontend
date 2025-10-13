import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { chatAPI } from '../api/client'
import type { Message } from '../types'
import MessageBubble from './MessageBubble'
import LoadingIndicator from './LoadingIndicator'
import EmptyState from './EmptyState'
import ErrorMessage from './ErrorMessage'

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const mutation = useMutation({
    mutationFn: chatAPI.sendMessage,
    onSuccess: (data) => {
      setError(null)
      const newMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: data.response,
        timestamp: Date.now(),
        sources: data.sources,
      }
      setMessages((prev) => [...prev, newMessage])
    },
    onError: (error: any) => {
      setError(error.message || '알 수 없는 오류가 발생했습니다.')
    },
  })

  const handleSubmit = (question?: string) => (e?: React.FormEvent) => {
    e?.preventDefault()
    const query = question || input.trim()
    if (!query || mutation.isPending) return

    setError(null)
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    mutation.mutate({
      query,
      conversation_history: messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      })),
      top_k: 5,
    })
  }

  const handleRetry = () => {
    if (messages.length > 0) {
      const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')
      if (lastUserMessage) {
        setError(null)
        mutation.mutate({
          query: lastUserMessage.content,
          conversation_history: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          top_k: 5,
        })
      }
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] glass rounded-3xl shadow-2xl overflow-hidden border border-gray-200/50">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.length === 0 && !mutation.isPending && (
          <EmptyState onSuggestedQuestion={(q) => handleSubmit(q)()} />
        )}

        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </AnimatePresence>

        {error && !mutation.isPending && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {mutation.isPending && <LoadingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSubmit()}
        className="p-4 sm:p-6 bg-gradient-to-r from-gray-50 to-blue-50/30 border-t border-gray-200/60"
      >
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="궁금한 점을 물어보세요..."
            className="flex-1 px-5 py-3.5 sm:px-6 sm:py-4 rounded-2xl border-2 border-gray-300/60 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all text-base sm:text-lg bg-white shadow-sm"
            disabled={mutation.isPending}
          />
          <motion.button
            type="submit"
            disabled={!input.trim() || mutation.isPending}
            className="px-5 py-3.5 sm:px-6 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-2xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: input.trim() ? 1.05 : 1 }}
            whileTap={{ scale: input.trim() ? 0.95 : 1 }}
          >
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">전송</span>
          </motion.button>
        </div>

        <p className="text-xs sm:text-sm text-gray-600 mt-3 text-center font-medium">
          💡 토덕이는 정부 공식 문서를 기반으로 답변합니다. 상세한 내용은 관할 기관에 문의하세요.
        </p>
      </form>
    </div>
  )
}
