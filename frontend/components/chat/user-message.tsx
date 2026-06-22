'use client'

import { File } from 'lucide-react'
import { Message } from '@/lib/types'

export function UserMessage({ message }: { message: Message }) {
  return (
    <div className="flex justify-end animate-fade-up">
      <div className="max-w-[85%] md:max-w-[70%]">
        {message.file && (
          <div className="flex items-center gap-2 mb-2 justify-end">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-[rgba(245,166,35,0.3)] bg-[rgba(245,166,35,0.08)] text-[12px] font-[family-name:var(--font-jetbrains)] text-[#F2F0EB]"
            >
              <File className="w-3.5 h-3.5 text-[#F5A623]" />
              {message.file.name}
            </div>
          </div>
        )}
        <div
          className="text-[#F2F0EB]"
          style={{
            background: 'rgba(245,166,35,0.10)',
            borderLeft: '2px solid #F5A623',
            padding: '12px 16px',
            borderRadius: '0 14px 14px 0',
          }}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
        </div>
      </div>
    </div>
  )
}
