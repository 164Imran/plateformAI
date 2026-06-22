import type {
  TokenPair,
  User,
  QuotaStatus,
  ChatApiResponse,
  Conversation,
  ConversationDetail,
  ChatMode,
  Message,
} from '@/lib/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

// Fenêtre glissante : on n'envoie jamais plus de 20 messages au backend (ARCH-4)
const CONTEXT_WINDOW = 20

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function apiFetch<T>(path: string, options: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, options)
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail ?? `Erreur HTTP ${res.status}`)
  }
  return res.json() as Promise<T>
}

function jsonHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

// ---------------------------------------------------------------------------
// Auth — pas de token requis
// ---------------------------------------------------------------------------

export async function login(email: string, password: string): Promise<TokenPair> {
  // OAuth2PasswordRequestForm exige application/x-www-form-urlencoded
  const body = new URLSearchParams({ username: email, password })
  return apiFetch<TokenPair>('/auth/token', { method: 'POST', body })
}

export async function register(email: string, password: string): Promise<User> {
  return apiFetch<User>('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
}

export async function refreshToken(token: string): Promise<TokenPair> {
  return apiFetch<TokenPair>('/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: token }),
  })
}

// ---------------------------------------------------------------------------
// Auth — token requis
// ---------------------------------------------------------------------------

export async function getMe(token: string): Promise<User> {
  return apiFetch<User>('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
}

// ---------------------------------------------------------------------------
// Chat
// ---------------------------------------------------------------------------

export async function sendChat(
  token: string,
  messages: Pick<Message, 'role' | 'content'>[],
  mode: ChatMode,
  conversationId?: number,
): Promise<ChatApiResponse> {
  // Fenêtre glissante : on tronque avant envoi pour éviter d'exploser les quotas
  const bounded = messages.slice(-CONTEXT_WINDOW)

  return apiFetch<ChatApiResponse>('/chat', {
    method: 'POST',
    headers: jsonHeaders(token),
    body: JSON.stringify({
      messages: bounded.map((m) => ({ role: m.role, content: m.content })),
      mode,
      conversation_id: conversationId ?? null,
    }),
  })
}

export async function getQuota(token: string): Promise<QuotaStatus> {
  return apiFetch<QuotaStatus>('/chat/quota', {
    headers: { Authorization: `Bearer ${token}` },
  })
}

// ---------------------------------------------------------------------------
// Conversations
// ---------------------------------------------------------------------------

export async function listConversations(token: string): Promise<Conversation[]> {
  const raw = await apiFetch<Array<{
    id: number
    title: string
    created_at: string
    updated_at: string
  }>>('/conversations', { headers: { Authorization: `Bearer ${token}` } })

  // Normalise snake_case → camelCase pour correspondre à nos types
  return raw.map((c) => ({
    id: c.id,
    title: c.title,
    createdAt: c.created_at,
    updatedAt: c.updated_at,
  }))
}

export async function getConversation(
  token: string,
  id: number,
): Promise<ConversationDetail> {
  const raw = await apiFetch<{
    id: number
    title: string
    created_at: string
    updated_at: string
    messages: Array<{ id: number; role: string; content: string; created_at: string }>
  }>(`/conversations/${id}`, { headers: { Authorization: `Bearer ${token}` } })

  return {
    id: raw.id,
    title: raw.title,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    messages: raw.messages.map((m) => ({
      id: String(m.id),
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
  }
}

export async function deleteConversation(token: string, id: number): Promise<void> {
  // 204 No Content — ne pas tenter de parser le body
  const res = await fetch(`${API_BASE}/conversations/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail ?? `Erreur HTTP ${res.status}`)
  }
}
