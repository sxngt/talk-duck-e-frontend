import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass border-b border-gray-200/50 sticky top-0 z-50 shadow-lg shadow-blue-100/50"
    >
      <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-xl"></div>
            <img
              src="/toduck-e.png"
              alt="토덕이"
              className="w-12 h-12 sm:w-14 sm:h-14 relative z-10 drop-shadow-lg"
            />
          </motion.div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gradient">
              이래가꼬
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 font-medium tracking-wide">
              정부 지원사업 안내 챗봇
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-green-400/20 rounded-full blur-md"></div>
            <div className="relative px-4 py-1.5 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/60 text-green-700 rounded-full text-sm font-semibold shadow-sm flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="hidden sm:inline">온라인</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}
