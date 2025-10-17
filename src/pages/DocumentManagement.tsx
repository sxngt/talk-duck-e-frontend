import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload,
  FileText,
  Trash2,
  Download,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'
import { adminAPI } from '../api/client'

export default function DocumentManagement() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
  const queryClient = useQueryClient()

  const { data: documentsData, isLoading } = useQuery({
    queryKey: ['documents'],
    queryFn: adminAPI.getDocuments,
  })

  const uploadMutation = useMutation({
    mutationFn: adminAPI.uploadDocument,
    onMutate: () => {
      setUploadStatus('uploading')
    },
    onSuccess: () => {
      setUploadStatus('success')
      setSelectedFile(null)
      queryClient.invalidateQueries({ queryKey: ['documents'] })
      setTimeout(() => setUploadStatus('idle'), 3000)
    },
    onError: () => {
      setUploadStatus('error')
      setTimeout(() => setUploadStatus('idle'), 3000)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: adminAPI.deleteDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
    }
  }

  const handleUpload = () => {
    if (selectedFile) {
      uploadMutation.mutate(selectedFile)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50">
        <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-2">
          문서 관리
        </h2>
        <p className="text-gray-600">
          PDF 문서를 업로드하고 관리하세요
        </p>
      </div>

      {/* Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <Upload className="w-5 h-5" />
          문서 업로드
        </h3>

        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center gap-3"
            >
              <div className="p-4 bg-blue-50 rounded-full">
                <FileText className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900 mb-1">
                  PDF 파일을 선택하세요
                </p>
                <p className="text-sm text-gray-600">
                  클릭하거나 드래그하여 파일 업로드
                </p>
              </div>
            </label>
          </div>

          {selectedFile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-blue-50 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-600">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleUpload}
                disabled={uploadStatus === 'uploading'}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50"
              >
                {uploadStatus === 'uploading' ? '업로드 중...' : '업로드'}
              </motion.button>
            </motion.div>
          )}

          <AnimatePresence>
            {uploadStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-green-800 font-medium">
                  파일이 성공적으로 업로드되었습니다!
                </p>
              </motion.div>
            )}

            {uploadStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-600" />
                <p className="text-red-800 font-medium">
                  업로드 중 오류가 발생했습니다.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Documents List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-6 text-gray-900">
          업로드된 문서 ({documentsData?.total || 0})
        </h3>

        {isLoading ? (
          <div className="text-center py-8 text-gray-600">로딩 중...</div>
        ) : documentsData?.documents.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p>업로드된 문서가 없습니다</p>
          </div>
        ) : (
          <div className="space-y-3">
            {documentsData?.documents.map((doc: any) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {doc.name}
                      </h4>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span>{formatFileSize(doc.size)}</span>
                        <span>•</span>
                        <span>{doc.chunks} 청크</span>
                        <span>•</span>
                        <span>{formatDate(doc.uploaded_at)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="다운로드"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => deleteMutation.mutate(doc.id)}
                      disabled={deleteMutation.isPending}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                      title="삭제"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
