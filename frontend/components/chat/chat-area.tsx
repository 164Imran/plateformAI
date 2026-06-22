'use client'

import { useRef, useEffect } from 'react'
import { Message, ChatMode } from '@/lib/types'
import { UserMessage } from './user-message'
import { AssistantMessage } from './assistant-message'
import { StreamingIndicator } from './streaming-indicator'
import { EmptyState } from './empty-state'

type ChatAreaProps = {
  messages: Message[]
  isStreaming: boolean
  mode: ChatMode
  onSuggestionClick: (suggestion: string) => void
}

export function ChatArea({ messages, isStreaming, mode, onSuggestionClick }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isStreaming])

  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-hidden">
        <EmptyState mode={mode} onSuggestionClick={onSuggestionClick} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      <div className="max-w-[720px] mx-auto px-4 py-6 space-y-6">
        {messages.map((message) =>
          message.role === 'user' ? (
            <UserMessage key={message.id} message={message} />
          ) : (
            <AssistantMessage key={message.id} message={message} />
          )
        )}
        
        {isStreaming && (
          <div className="flex justify-start">
            <div className="pl-4">
              <StreamingIndicator />
            </div>
          </div>
        )}
        
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
