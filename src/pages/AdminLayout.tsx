import { Outlet, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Database, MessageSquare, Home, Settings } from 'lucide-react'

export default function AdminLayout() {
  const navItems = [
    { to: '/admin', icon: Settings, label: '대시보드', end: true },
    { to: '/admin/documents', icon: FileText, label: '문서 관리' },
    { to: '/admin/indexing', icon: Database, label: '인덱싱' },
    { to: '/admin/tone', icon: MessageSquare, label: '말투 설정' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Header */}
      <header className="glass border-b border-gray-200/50 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src="/toduck-e.png"
                alt="토덕이"
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gradient">
                  이래가꼬 관리자
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">
                  시스템 관리 콘솔
                </p>
              </div>
            </div>
            <NavLink
              to="/"
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">사용자 페이지</span>
            </NavLink>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:w-64 flex-shrink-0"
          >
            <nav className="glass rounded-2xl p-4 shadow-lg border border-gray-200/50">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                            : 'text-gray-700 hover:bg-blue-50'
                        }`
                      }
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex-1"
          >
            <Outlet />
          </motion.main>
        </div>
      </div>
    </div>
  )
}
