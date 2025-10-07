import axios from 'axios'
import type { ChatRequest, ChatResponse } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const chatAPI = {
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const { data } = await apiClient.post<ChatResponse>('/chat', request)
    return data
  },

  healthCheck: async () => {
    const { data } = await apiClient.get('/health')
    return data
  },
}

export const adminAPI = {
  // 통계 조회
  getStats: async () => {
    const { data } = await apiClient.get('/stats')
    return data
  },

  // 벡터 스토어 초기화
  initializeVectorStore: async (forceRebuild: boolean = false) => {
    const { data } = await apiClient.post('/initialize', { force_rebuild: forceRebuild })
    return data
  },

  // 문서 업로드 (목업 - 백엔드 엔드포인트 없음)
  uploadDocument: async (file: File) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    return {
      success: true,
      message: `"${file.name}" 업로드 완료 (목업)`,
      filename: file.name,
    }
  },

  // 문서 목록 조회 (목업)
  getDocuments: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    return {
      documents: [
        {
          id: '1',
          name: '2024년_출산지원금_안내.pdf',
          size: 2458000,
          uploaded_at: '2024-01-15T09:30:00Z',
          chunks: 125,
        },
        {
          id: '2',
          name: '육아휴직_급여_신청_가이드.pdf',
          size: 1895000,
          uploaded_at: '2024-01-10T14:20:00Z',
          chunks: 98,
        },
      ],
      total: 2,
    }
  },

  // 문서 삭제 (목업)
  deleteDocument: async (documentId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 800))
    return {
      success: true,
      message: '문서 삭제 완료 (목업)',
    }
  },

  // 말투 설정 조회 (목업)
  getToneSettings: async () => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return {
      system_prompt: `당신은 "이래가꼬"라는 정부 지원사업 안내 전문 챗봇입니다.

## 역할과 목표
- 대한민국 정부의 출산 및 양육 지원사업에 대해 시민들에게 정확하고 친절하게 안내합니다
- 복잡한 정책을 쉽고 이해하기 쉽게 설명합니다
- 사용자의 상황에 맞는 맞춤형 정보를 제공합니다`,
      tone: 'friendly',
      formality: 'casual',
    }
  },

  // 말투 설정 업데이트 (목업)
  updateToneSettings: async (settings: any) => {
    await new Promise((resolve) => setTimeout(resolve, 800))
    return {
      success: true,
      message: '말투 설정 저장 완료 (목업)',
      settings,
    }
  },
}
