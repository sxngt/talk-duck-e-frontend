import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Database, FileText, Activity, CheckCircle } from 'lucide-react'
import { adminAPI } from '../api/client'

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: adminAPI.getStats,
    refetchInterval: 10000,
  })

  const statCards = [
    {
      title: '총 문서 수',
      value: stats?.total_documents || 0,
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
    },
    {
      title: '벡터 임베딩',
      value: stats?.collection_count || 0,
      icon: Database,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
    },
    {
      title: '시스템 상태',
      value: '정상',
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
    },
    {
      title: 'API 상태',
      value: '활성',
      icon: Activity,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50">
        <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-2">
          시스템 대시보드
        </h2>
        <p className="text-gray-600">
          이래가꼬 챗봇 시스템의 현재 상태를 확인하세요
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`glass rounded-2xl p-6 shadow-lg border border-gray-200/50 bg-gradient-to-br ${card.bgColor}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`p-3 rounded-xl bg-gradient-to-r ${card.color} shadow-lg`}
              >
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm font-semibold text-gray-600 mb-1">
              {card.title}
            </h3>
            <p className="text-3xl font-bold text-gray-900">
              {isLoading ? (
                <span className="text-gray-400">-</span>
              ) : (
                card.value
              )}
            </p>
          </motion.div>
        ))}
      </div>

      {/* System Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-4 text-gray-900">시스템 정보</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white/60 rounded-xl p-4 border border-gray-200/50">
            <p className="text-sm text-gray-600 mb-1">컬렉션 이름</p>
            <p className="font-semibold text-gray-900">
              {stats?.collection_name || '-'}
            </p>
          </div>
          <div className="bg-white/60 rounded-xl p-4 border border-gray-200/50">
            <p className="text-sm text-gray-600 mb-1">임베딩 모델</p>
            <p className="font-semibold text-gray-900">
              text-embedding-3-large
            </p>
          </div>
          <div className="bg-white/60 rounded-xl p-4 border border-gray-200/50">
            <p className="text-sm text-gray-600 mb-1">LLM 모델</p>
            <p className="font-semibold text-gray-900">GPT-4 Turbo</p>
          </div>
          <div className="bg-white/60 rounded-xl p-4 border border-gray-200/50">
            <p className="text-sm text-gray-600 mb-1">벡터 DB</p>
            <p className="font-semibold text-gray-900">ChromaDB</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
