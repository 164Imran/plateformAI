'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Paperclip, ArrowUp, X, File } from 'lucide-react'
import { ChatInputProps } from '@/lib/types'

export function ChatInput({ onSend, mode, disabled }: ChatInputProps) {
  const [content, setContent] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = '48px'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [])

  useEffect(() => { adjustHeight() }, [content, adjustHeight])

  const handleSubmit = () => {
    if (!content.trim() && !file) return
    onSend(content.trim(), file)
    setContent('')
    setFile(null)
    if (textareaRef.current) textareaRef.current.style.height = '48px'
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const hasContent = content.trim().length > 0 || file !== null

  const placeholder = mode === 'chat'
    ? 'Ask anything about AI research...'
    : 'Write code or describe what you need...'

  return (
    <div
      className="sticky bottom-0 pt-8 pb-6 px-4"
      style={{
        background: 'linear-gradient(to top, rgba(9,9,10,0.98) 0%, rgba(9,9,10,0.88) 40%, rgba(9,9,10,0.5) 70%, rgba(9,9,10,0) 100%)',
        zIndex: 20,
      }}
    >
      <div className="max-w-[760px] mx-auto">
        {mode === 'code' && (
          <div className="flex items-center gap-2 mb-3 justify-center">
            <div className="w-2 h-2 bg-[#F5A623] rounded-full animate-pulse-dot" />
            <span className="text-[10px] uppercase tracking-wider text-[rgba(242,240,235,0.35)] font-[family-name:var(--font-jetbrains)]">
              CODE MODE — 30 REQ/MONTH
            </span>
          </div>
        )}

        {file && (
          <div className="flex items-center gap-2 mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[rgba(245,166,35,0.3)] bg-[rgba(245,166,35,0.08)]">
              <File className="w-3.5 h-3.5 text-[#F5A623]" />
              <span className="text-[12px] font-[family-name:var(--font-jetbrains)] text-[#F2F0EB] max-w-[200px] truncate">
                {file.name}
              </span>
              <button
                onClick={() => setFile(null)}
                className="p-0.5 text-[#F5A623] hover:text-[#F2F0EB]"
                style={{ transition: 'color 120ms ease' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Input container */}
        <div
          className="flex items-end gap-3 p-2.5 shadow-lg shadow-black/20"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${focused ? 'rgba(245,166,35,0.35)' : 'rgba(255,255,255,0.08)'}`,
            transition: 'border-color 120ms ease',
            borderRadius: 16,
          }}
        >
          {/* Paperclip */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="w-11 h-11 flex items-center justify-center flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              color: '#4a4a4a',
              transition: 'color 120ms ease',
              borderRadius: 10,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#F5A623' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#4a4a4a' }}
            onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)' }}
            onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.md,.docx,.csv,.json,.py,.js,.ts"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) setFile(f); e.target.value = '' }}
            className="hidden"
          />

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="flex-1 resize-none bg-transparent text-[#F2F0EB] text-sm placeholder:text-[rgba(242,240,235,0.3)] focus:outline-none py-3 px-1 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              minHeight: 48,
              maxHeight: 160,
              overflowY: 'auto',
              scrollbarWidth: 'none',
            }}
          />

          {/* Send */}
          <button
            onClick={handleSubmit}
            disabled={disabled || !hasContent}
            className="w-11 h-11 flex items-center justify-center flex-shrink-0 text-[#09090a] disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(to right, #F5A623, #D4900F)',
              transition: 'transform 120ms ease, box-shadow 120ms ease',
              boxShadow: hasContent && !disabled ? '0 0 0 0 rgba(245,166,35,0.4)' : 'none',
              animation: hasContent && !disabled ? 'send-pulse 2s ease-in-out infinite' : 'none',
              borderRadius: 12,
            }}
            onMouseDown={(e) => { if (!disabled && hasContent) e.currentTarget.style.transform = 'scale(0.97)' }}
            onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-center text-[10px] font-[family-name:var(--font-jetbrains)] text-[rgba(242,240,235,0.25)]">
          IM.AI peut produire des informations inexactes. Vérifiez les détails importants.
        </p>
      </div>
    </div>
  )
}
