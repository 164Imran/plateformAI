'use client'

import { Sparkles, Code, BookOpen, Lightbulb } from 'lucide-react'
import { ChatMode } from '@/lib/types'

type EmptyStateProps = {
  mode: ChatMode
  onSuggestionClick: (suggestion: string) => void
}

const chatSuggestions = [
  { icon: Sparkles, text: 'Explain quantum computing in simple terms' },
  { icon: BookOpen, text: 'Summarize the latest AI research trends' },
  { icon: Lightbulb, text: 'What are the best practices for prompt engineering?' },
  { icon: Code, text: 'Compare React Server Components vs Client Components' },
]

const codeSuggestions = [
  { icon: Code, text: 'Write a TypeScript function to debounce API calls' },
  { icon: Sparkles, text: 'Create a React hook for infinite scrolling' },
  { icon: Lightbulb, text: 'Build a rate limiter with Redis' },
  { icon: BookOpen, text: 'Implement a binary search tree in Python' },
]

export function EmptyState({ mode, onSuggestionClick }: EmptyStateProps) {
  const suggestions = mode === 'chat' ? chatSuggestions : codeSuggestions

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 animate-fade-up">
      <h2
        className="font-[family-name:var(--font-syne)] text-[#F2F0EB] animate-glow-breathe mb-4 text-center"
        style={{ fontSize: 48, fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1 }}
      >
        AAC <span className="text-[#F5A623]">Platform</span>
      </h2>
      <p
        className="text-center mb-10"
        style={{
          fontSize: 15,
          color: '#6b6b6b',
          fontWeight: 400,
          maxWidth: 420,
          lineHeight: 1.6,
        }}
      >
        {mode === 'chat'
          ? 'Your intelligent assistant for research, analysis, and creative exploration.'
          : 'Your AI-powered coding companion for development and debugging.'}
      </p>

      <div
        className="grid gap-3 w-full"
        style={{ maxWidth: 580, gridTemplateColumns: 'repeat(2, 1fr)' }}
      >
        {suggestions.map((s, i) => (
          <button
            key={i}
            onClick={() => onSuggestionClick(s.text)}
            className="flex items-start gap-3 p-4 text-left"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              transition: 'background 150ms ease, border-color 150ms ease',
              borderRadius: 14,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(245,166,35,0.04)'
              e.currentTarget.style.borderColor = 'rgba(245,166,35,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
            }}
            onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)' }}
            onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          >
            <s.icon
              className="flex-shrink-0 mt-0.5 text-[#F5A623]"
              style={{ width: 18, height: 18 }}
            />
            <span
              style={{
                fontSize: 13,
                color: '#c0bdb8',
                lineHeight: 1.4,
              }}
            >
              {s.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
