import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Settings } from 'lucide-react'
import ChatInterface from '../components/ChatInterface'
import Header from '../components/Header'

export default function UserPage() {
  const [isInitialized, setIsInitialized] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Admin Link */}
      <Link
        to="/admin"
        className="fixed bottom-6 right-4 sm:right-6 z-40 p-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all group"
        title="관리자 페이지"
      >
        <Settings className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
      </Link>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        {!isInitialized ? (
          <Welcome onStart={() => setIsInitialized(true)} />
        ) : (
          <ChatInterface />
        )}
      </main>

      <Footer />
    </div>
  )
}

function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center"
    >
      <motion.img
        src="/toduck-e.png"
        alt="토덕이"
        className="w-48 h-48 object-contain mb-8"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
        이래가꼬
      </h1>

      <p className="text-xl text-gray-600 mb-2">정부 지원사업 안내 챗봇</p>

      <p className="text-gray-500 mb-8 max-w-md">
        출산 및 양육 지원사업에 대해 궁금하신 점을
        <br />
        편하게 물어보세요!
      </p>

      <motion.button
        onClick={onStart}
        className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        토덕이와 대화 시작하기 🦆
      </motion.button>
    </motion.div>
  )
}

function Footer() {
  return (
    <footer className="py-6 text-center text-gray-500 text-sm border-t">
      <p>© 2024 김해시 이래가꼬. Made with ❤️</p>
    </footer>
  )
}
