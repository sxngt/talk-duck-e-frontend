export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  sources?: DocumentSource[]
}

export interface DocumentSource {
  source: string
  chunk_id: number
  content_preview: string
}

export interface ChatRequest {
  query: string
  conversation_history?: Array<{ role: string; content: string }>
  top_k?: number
}

export interface ChatResponse {
  response: string
  sources: DocumentSource[]
  metadata: {
    documents_found: number
    model: string
    tokens_used?: {
      prompt: number
      completion: number
      total: number
    }
    duration_ms: number
  }
}
