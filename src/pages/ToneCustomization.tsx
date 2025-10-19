import { useState, useEffect } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { MessageSquare, Save, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react'
import { adminAPI } from '../api/client'

export default function ToneCustomization() {
  const [systemPrompt, setSystemPrompt] = useState('')
  const [tone, setTone] = useState('friendly')
  const [formality, setFormality] = useState('casual')
  const [hasChanges, setHasChanges] = useState(false)

  const { data: settings, isLoading } = useQuery({
    queryKey: ['tone-settings'],
    queryFn: adminAPI.getToneSettings,
  })

  useEffect(() => {
    if (settings) {
      setSystemPrompt(settings.system_prompt)
      setTone(settings.tone)
      setFormality(settings.formality)
    }
  }, [settings])

  const saveMutation = useMutation({
    mutationFn: () =>
      adminAPI.updateToneSettings({
        system_prompt: systemPrompt,
        tone,
        formality,
      }),
  })

  const handleSave = () => {
    saveMutation.mutate()
    setHasChanges(false)
  }

  const handleReset = () => {
    if (settings) {
      setSystemPrompt(settings.system_prompt)
      setTone(settings.tone)
      setFormality(settings.formality)
      setHasChanges(false)
    }
  }

  const handleChange = () => {
    setHasChanges(true)
  }

  const toneOptions = [
    { value: 'friendly', label: '친근한', description: '따뜻하고 친근한 말투' },
    { value: 'professional', label: '전문적', description: '전문적이고 신뢰감 있는 말투' },
    { value: 'cheerful', label: '활기찬', description: '밝고 에너지 넘치는 말투' },
  ]

  const formalityOptions = [
    { value: 'casual', label: '존댓말 (편안)', description: '~요, ~니다 (친근한 존댓말)' },
    { value: 'formal', label: '격식체', description: '~습니다, ~하십시오 (정중한 격식)' },
    { value: 'mixed', label: '혼합', description: '상황에 따라 자연스럽게' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50">
        <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-2">
          말투 커스터마이제이션
        </h2>
        <p className="text-gray-600">
          챗봇의 성격과 말투를 설정하세요
        </p>
      </div>

      {/* System Prompt */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          시스템 프롬프트
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          챗봇의 역할, 목표, 답변 방식을 정의하는 기본 지침입니다.
        </p>

        <textarea
          value={systemPrompt}
          onChange={(e) => {
            setSystemPrompt(e.target.value)
            handleChange()
          }}
          rows={12}
          className="w-full px-5 py-4 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all font-mono text-sm"
          placeholder="시스템 프롬프트를 입력하세요..."
          disabled={isLoading}
        />
      </motion.div>

      {/* Tone Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-6 text-gray-900">말투 스타일</h3>

        <div className="space-y-6">
          {/* Tone */}
          <div>
            <label className="block font-semibold text-gray-900 mb-3">
              톤 (Tone)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {toneOptions.map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-xl p-4 border-2 transition-all ${
                    tone === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="tone"
                    value={option.value}
                    checked={tone === option.value}
                    onChange={(e) => {
                      setTone(e.target.value)
                      handleChange()
                    }}
                    className="sr-only"
                  />
                  <p className="font-semibold text-gray-900 mb-1">
                    {option.label}
                  </p>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </label>
              ))}
            </div>
          </div>

          {/* Formality */}
          <div>
            <label className="block font-semibold text-gray-900 mb-3">
              격식 (Formality)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {formalityOptions.map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-xl p-4 border-2 transition-all ${
                    formality === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="formality"
                    value={option.value}
                    checked={formality === option.value}
                    onChange={(e) => {
                      setFormality(e.target.value)
                      handleChange()
                    }}
                    className="sr-only"
                  />
                  <p className="font-semibold text-gray-900 mb-1">
                    {option.label}
                  </p>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </label>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/50"
      >
        <h3 className="text-xl font-bold mb-4 text-gray-900">미리보기</h3>
        <div className="bg-white rounded-xl p-5 border border-gray-200">
          <p className="text-sm text-gray-600 mb-3">
            현재 설정으로 답변하는 예시:
          </p>
          <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-4 border border-blue-200/60">
            <p className="text-gray-900 leading-relaxed">
              {tone === 'friendly' &&
                '안녕하세요! 출산 지원금에 대해 궁금하시군요. 제가 친절하게 안내해드릴게요.'}
              {tone === 'professional' &&
                '출산 지원금 관련 문의에 대해 정확한 정보를 제공해드리겠습니다.'}
              {tone === 'cheerful' &&
                '와, 좋은 질문이에요! 출산 지원금에 대해 재미있게 알려드릴게요!'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex gap-3 justify-end"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleReset}
          disabled={!hasChanges || isLoading}
          className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          초기화
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={!hasChanges || saveMutation.isPending}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Save className="w-5 h-5" />
          {saveMutation.isPending ? '저장 중...' : '저장'}
        </motion.button>
      </motion.div>

      {/* Status Messages */}
      {saveMutation.isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border-2 border-green-200 rounded-xl p-5 flex items-center gap-3"
        >
          <CheckCircle className="w-6 h-6 text-green-600" />
          <p className="text-green-900 font-medium">
            설정이 성공적으로 저장되었습니다!
          </p>
        </motion.div>
      )}

      {saveMutation.isError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border-2 border-red-200 rounded-xl p-5 flex items-center gap-3"
        >
          <AlertCircle className="w-6 h-6 text-red-600" />
          <p className="text-red-900 font-medium">
            저장 중 오류가 발생했습니다.
          </p>
        </motion.div>
      )}
    </div>
  )
}
