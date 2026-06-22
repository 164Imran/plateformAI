'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import type { Message } from '@/lib/types'

// Autoriser les classes KaTeX générées par rehype-katex (nécessaire pour le rendu)
const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    span: [...(defaultSchema.attributes?.span ?? []), 'className'],
    div: [...(defaultSchema.attributes?.div ?? []), 'className'],
  },
}

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="opacity-0 group-hover:opacity-100 p-1.5 text-[rgba(242,240,235,0.4)] hover:text-[#F2F0EB] rounded-lg hover:bg-[rgba(242,240,235,0.05)]"
      style={{ transition: 'all 120ms ease' }}
    >
      {copied
        ? <Check className="w-3.5 h-3.5 text-[#F5A623]" />
        : <Copy className="w-3.5 h-3.5" />
      }
    </button>
  )
}

export function AssistantMessage({ message }: { message: Message }) {
  return (
    <div className="flex justify-start animate-fade-up">
      <div className="max-w-[85%] md:max-w-[75%]">
        <div
          style={{
            paddingLeft: 16,
            paddingTop: 8,
            paddingBottom: 8,
            borderLeft: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0 14px 14px 0',
          }}
        >
          <div className="text-[#F2F0EB] text-sm leading-relaxed prose-im">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[
                [rehypeSanitize, sanitizeSchema],
                [rehypeKatex, { throwOnError: false }],
              ]}
              components={{
                // Blocs de code avec bouton copier
                pre({ children, ...props }) {
                  return (
                    <div className="relative group my-4">
                      <div
                        className="overflow-hidden"
                        style={{
                          background: 'rgba(20,20,21,0.9)',
                          border: '1px solid rgba(242,240,235,0.08)',
                          borderRadius: 8,
                        }}
                      >
                        <pre className="p-4 overflow-x-auto custom-scrollbar" {...props}>
                          {children}
                        </pre>
                      </div>
                    </div>
                  )
                },
                code({ className, children, ...props }) {
                  const isBlock = className?.startsWith('language-')
                  const lang = className?.replace('language-', '')
                  const code = String(children).replace(/\n$/, '')

                  if (!isBlock) {
                    return (
                      <code
                        className="font-[family-name:var(--font-jetbrains)] text-[#F5A623] bg-[rgba(245,166,35,0.1)] px-1.5 py-0.5 rounded text-xs"
                        {...props}
                      >
                        {children}
                      </code>
                    )
                  }

                  return (
                    <div className="relative group">
                      {lang && (
                        <div
                          className="px-4 py-2 flex items-center justify-between"
                          style={{
                            borderBottom: '1px solid rgba(242,240,235,0.08)',
                            background: 'rgba(245,166,35,0.03)',
                          }}
                        >
                          <span className="text-[11px] uppercase tracking-wider text-[rgba(242,240,235,0.4)] font-[family-name:var(--font-jetbrains)]">
                            {lang}
                          </span>
                          <CopyButton code={code} />
                        </div>
                      )}
                      <code
                        className="block text-sm font-[family-name:var(--font-jetbrains)] text-[#F2F0EB] leading-relaxed"
                        {...props}
                      >
                        {children}
                      </code>
                    </div>
                  )
                },
                p({ children }) {
                  return <p className="mb-3 last:mb-0">{children}</p>
                },
                ul({ children }) {
                  return <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>
                },
                ol({ children }) {
                  return <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>
                },
                li({ children }) {
                  return <li className="text-[rgba(242,240,235,0.85)]">{children}</li>
                },
                strong({ children }) {
                  return <strong className="text-[#F2F0EB] font-semibold">{children}</strong>
                },
                h1({ children }) {
                  return <h1 className="text-lg font-semibold text-[#F2F0EB] mb-2 mt-4">{children}</h1>
                },
                h2({ children }) {
                  return <h2 className="text-base font-semibold text-[#F2F0EB] mb-2 mt-3">{children}</h2>
                },
                h3({ children }) {
                  return <h3 className="text-sm font-semibold text-[#F2F0EB] mb-1 mt-3">{children}</h3>
                },
                blockquote({ children }) {
                  return (
                    <blockquote
                      className="pl-3 my-2 text-[rgba(242,240,235,0.6)] italic"
                      style={{ borderLeft: '2px solid rgba(245,166,35,0.4)' }}
                    >
                      {children}
                    </blockquote>
                  )
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>

          {message.sources && message.sources.length > 0 && (
            <div
              className="mt-4 pt-4"
              style={{ borderTop: '1px solid rgba(242,240,235,0.08)' }}
            >
              <p className="text-[10px] uppercase tracking-wider text-[rgba(242,240,235,0.35)] font-[family-name:var(--font-jetbrains)] mb-2">
                Sources
              </p>
              <div className="flex flex-wrap gap-2">
                {message.sources.map((source, i) => (
                  <a
                    key={i}
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#F5A623] hover:text-[#F2F0EB] font-[family-name:var(--font-jetbrains)] px-2 py-1 bg-[rgba(245,166,35,0.08)] hover:bg-[rgba(245,166,35,0.15)]"
                    style={{ borderRadius: 6, transition: 'all 120ms ease' }}
                  >
                    [{i + 1}]
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
