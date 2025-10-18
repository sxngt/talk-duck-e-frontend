import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Database, RefreshCw, AlertCircle, CheckCircle, Zap } from 'lucide-react'
import { adminAPI } from '../api/client'

export default function IndexingManagement() {
  const [forceRebuild, setForceRebuild] = useState(false)
  const queryClient = useQueryClient()

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: adminAPI.getStats,
  })

  const initializeMutation = useMutation({
    mutationFn: () => adminAPI.initializeVectorStore(forceRebuild),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] })
    },
  })

  const handleInitialize = () => {
    if (
      forceRebuild &&
      !confirm('모든 인덱스를 재구축하시겠습니까? 기존 데이터가 삭제됩니다.')
    ) {
      return
    }
    initializeMutation.mutate()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50">
        <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-2">
          인덱싱 관리
        </h2>
        <p className="text-gray-600">
          벡터 스토어를 초기화하고 문서를 인덱싱하세요
        </p>
      </div>

      {/* Current Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center gap-2">
          <Database className="w-5 h-5" />
          현재 상태
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200/60">
            <p className="text-sm font-semibold text-blue-800 mb-2">
              총 문서 수
            </p>
            <p className="text-3xl font-bold text-blue-900">
              {statsLoading ? '-' : stats?.total_documents || 0}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200/60">
            <p className="text-sm font-semibold text-purple-800 mb-2">
              벡터 임베딩
            </p>
            <p className="text-3xl font-bold text-purple-900">
              {statsLoading ? '-' : stats?.collection_count || 0}
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200/60">
            <p className="text-sm font-semibold text-green-800 mb-2">
              컬렉션 이름
            </p>
            <p className="text-lg font-bold text-green-900 truncate">
              {statsLoading ? '-' : stats?.collection_name || 'N/A'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Indexing Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          인덱싱 작업
        </h3>

        <div className="space-y-6">
          {/* Force Rebuild Option */}
          <div className="bg-white/60 rounded-xl p-5 border border-gray-200/50">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={forceRebuild}
                onChange={(e) => setForceRebuild(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">
                  강제 재구축 (Force Rebuild)
                </p>
                <p className="text-sm text-gray-600">
                  기존 인덱스를 삭제하고 처음부터 다시 구축합니다.
                  문서가 업데이트되었거나 임베딩 모델을 변경한 경우 사용하세요.
                </p>
              </div>
            </label>
          </div>

          {/* Initialize Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleInitialize}
            disabled={initializeMutation.isPending}
            className={`w-full px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 ${
              forceRebuild
                ? 'bg-gradient-to-r from-red-500 to-red-600 text-white'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
            } disabled:opacity-50`}
          >
            <RefreshCw
              className={`w-5 h-5 ${
                initializeMutation.isPending ? 'animate-spin' : ''
              }`}
            />
            <span>
              {initializeMutation.isPending
                ? '인덱싱 중...'
                : forceRebuild
                ? '강제 재구축 시작'
                : '인덱싱 시작'}
            </span>
          </motion.button>

          {/* Status Messages */}
          {initializeMutation.isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border-2 border-green-200 rounded-xl p-5 flex items-start gap-3"
            >
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-green-900 mb-1">
                  인덱싱 완료!
                </p>
                <p className="text-sm text-green-800">
                  {initializeMutation.data?.message}
                </p>
                {initializeMutation.data?.stats && (
                  <div className="mt-3 text-sm text-green-800">
                    <p>
                      • 처리된 문서: {initializeMutation.data.stats.total_documents}개
                    </p>
                    <p>
                      • 생성된 임베딩: {initializeMutation.data.stats.collection_count}개
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {initializeMutation.isError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border-2 border-red-200 rounded-xl p-5 flex items-start gap-3"
            >
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-900 mb-1">
                  인덱싱 실패
                </p>
                <p className="text-sm text-red-800">
                  {(initializeMutation.error as any)?.message || '알 수 없는 오류가 발생했습니다.'}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-4 text-gray-900">
          인덱싱 프로세스
        </h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <div>
              <p className="font-semibold text-gray-900">PDF 문서 처리</p>
              <p className="text-sm text-gray-600">
                업로드된 PDF 파일을 읽고 텍스트를 추출합니다
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <div>
              <p className="font-semibold text-gray-900">청크 분할</p>
              <p className="text-sm text-gray-600">
                긴 문서를 적절한 크기의 청크로 나눕니다
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold flex-shrink-0">
              3
            </div>
            <div>
              <p className="font-semibold text-gray-900">임베딩 생성</p>
              <p className="text-sm text-gray-600">
                OpenAI text-embedding-3-large 모델로 벡터 임베딩 생성
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold flex-shrink-0">
              4
            </div>
            <div>
              <p className="font-semibold text-gray-900">벡터 스토어 저장</p>
              <p className="text-sm text-gray-600">
                ChromaDB에 임베딩을 저장하고 인덱스를 구축합니다
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
