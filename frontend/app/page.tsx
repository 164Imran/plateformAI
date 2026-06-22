'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Sidebar } from '@/components/chat/sidebar'
import { ChatHeader } from '@/components/chat/chat-header'
import { ChatArea } from '@/components/chat/chat-area'
import { ChatInput } from '@/components/chat/chat-input'
import { AnimatedBg } from '@/components/chat/animated-bg'
import { useAuth } from '@/contexts/auth-context'
import * as api from '@/lib/api'
import type { Message, Conversation, ChatMode, QuotaStatus } from '@/lib/types'

export default function ChatPage() {
  const { accessToken, isLoading: authLoading } = useAuth()
  const router = useRouter()

  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<number | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [mode, setMode] = useState<ChatMode>('chat')
  const [isStreaming, setIsStreaming] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true)
  const [quota, setQuota] = useState<QuotaStatus | null>(null)

  // Redirection vers /login si pas authentifié (après vérification initiale)
  useEffect(() => {
    if (!authLoading && !accessToken) {
      router.push('/login')
    }
  }, [authLoading, accessToken, router])

  // Chargement initial : conversations + quota
  useEffect(() => {
    if (!accessToken) return

    const load = async () => {
      try {
        const [convs, q] = await Promise.all([
          api.listConversations(accessToken),
          api.getQuota(accessToken),
        ])
        setConversations(convs)
        setQuota(q)
      } catch {
        // Non-bloquant — l'app reste utilisable sans historique
      }
    }
    load()
  }, [accessToken])

  const handleSelectConversation = useCallback(async (id: number) => {
    setActiveConversationId(id)
    setMobileOpen(false)
    try {
      const detail = await api.getConversation(accessToken!, id)
      setMessages(detail.messages)
    } catch {
      toast.error('Impossible de charger la conversation')
    }
  }, [accessToken])

  const handleNewConversation = useCallback(() => {
    setActiveConversationId(null)
    setMessages([])
    setMobileOpen(false)
  }, [])

  const handleSend = useCallback(
    async (content: string, file?: File | null) => {
      if (!content.trim() && !file) return
      if (!accessToken) return

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content,
        file: file ? { name: file.name, type: file.type } : null,
      }

      // Ajout optimiste
      setMessages((prev) => [...prev, userMessage])
      setIsStreaming(true)

      try {
        const response = await api.sendChat(
          accessToken,
          [...messages, userMessage],
          mode,
          activeConversationId ?? undefined,
        )

        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response.reply,
          // Mapper rag_sources → sources (filtrer les identifiants internes upload:xxx)
          sources: response.rag_sources.filter((s) => s.startsWith('http')),
        }

        setMessages((prev) => [...prev, assistantMessage])
        setQuota(response.quota_remaining)

        const convId = response.conversation_id
        setActiveConversationId(convId)

        // Mettre à jour la liste latérale (ajout ou bump updatedAt)
        setConversations((prev) => {
          const exists = prev.find((c) => c.id === convId)
          if (exists) {
            return prev.map((c) =>
              c.id === convId ? { ...c, updatedAt: new Date().toISOString() } : c
            )
          }
          return [
            {
              id: convId,
              title: content.slice(0, 80),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...prev,
          ]
        })
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Erreur lors de l\'envoi')
        // Rollback de l'ajout optimiste
        setMessages((prev) => prev.filter((m) => m.id !== userMessage.id))
      } finally {
        setIsStreaming(false)
      }
    },
    [accessToken, messages, mode, activeConversationId],
  )

  const handleSuggestionClick = useCallback(
    (suggestion: string) => { handleSend(suggestion) },
    [handleSend],
  )

  // Écran vide pendant la vérification d'auth ou avant la redirection
  if (authLoading || !accessToken) {
    return <div className="h-screen" style={{ background: '#09090a' }} />
  }

  const requestsRemaining = mode === 'chat'
    ? (quota?.chat.remaining ?? 0)
    : (quota?.code.remaining ?? 0)

  return (
    <div className="h-screen flex overflow-hidden relative bg-[#09090a]">
      <AnimatedBg />
      <div className="noise-overlay" />

      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onNewConversation={handleNewConversation}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main
        className="flex-1 flex flex-col min-w-0 h-full relative"
        style={{ zIndex: 1 }}
      >
        <ChatHeader
          mode={mode}
          onModeChange={setMode}
          onMenuClick={() => setMobileOpen(true)}
          requestsRemaining={requestsRemaining}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          sidebarCollapsed={sidebarCollapsed}
        />

        <ChatArea
          messages={messages}
          isStreaming={isStreaming}
          mode={mode}
          onSuggestionClick={handleSuggestionClick}
        />

        <ChatInput
          onSend={handleSend}
          mode={mode}
          disabled={isStreaming}
        />
      </main>
    </div>
  )
}
