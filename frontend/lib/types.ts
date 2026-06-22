export type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  sources?: string[]
  file?: { name: string; type: string } | null
}

export type Conversation = {
  id: number
  title: string
  createdAt: string   // ISO string renvoyé par le backend
  updatedAt: string
}

export type ConversationDetail = Conversation & {
  messages: Message[]
}

export type User = {
  id: number
  email: string
  is_admin: boolean
  is_active: boolean
}

export type TokenPair = {
  access_token: string
  refresh_token: string
  token_type: string
}

export type QuotaStatus = {
  chat: { used: number; max: number; remaining: number }
  code: { used: number; max: number; remaining: number }
  reset_date: string
}

export type ChatApiResponse = {
  reply: string
  model_used: string
  quota_remaining: QuotaStatus
  conversation_id: number
  rag_sources: string[]
}

export type ChatMode = 'chat' | 'code'

export type ChatInputProps = {
  onSend: (content: string, file?: File | null) => void
  mode: ChatMode
  disabled?: boolean
}
