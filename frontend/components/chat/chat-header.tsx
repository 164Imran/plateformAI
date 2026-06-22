'use client'

import { Menu, PanelLeftOpen, PanelLeftClose } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatMode } from '@/lib/types'

type ChatHeaderProps = {
  mode: ChatMode
  onModeChange: (mode: ChatMode) => void
  onMenuClick: () => void
  requestsRemaining: number
  onToggleSidebar: () => void
  sidebarCollapsed: boolean
}

const MODES: { key: ChatMode; label: string }[] = [
  { key: 'chat', label: 'Chat' },
  { key: 'code', label: 'Code' },
]

export function ChatHeader({
  mode,
  onModeChange,
  onMenuClick,
  requestsRemaining,
  onToggleSidebar,
  sidebarCollapsed,
}: ChatHeaderProps) {
  return (
    <header
      className="h-14 flex items-center justify-between px-4 border-b border-[rgba(242,240,235,0.07)] glass-effect sticky top-0"
      style={{ zIndex: 30 }}
    >
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 -ml-2 text-[rgba(242,240,235,0.35)] hover:text-[#F2F0EB] rounded-lg hover:bg-[rgba(242,240,235,0.05)]"
        style={{ transition: 'all 120ms ease' }}
        onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)' }}
        onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Desktop sidebar toggle */}
      <button
        onClick={onToggleSidebar}
        className="hidden lg:flex p-2 -ml-2 text-[rgba(242,240,235,0.35)] hover:text-[#F2F0EB] rounded-lg hover:bg-[rgba(242,240,235,0.05)]"
        style={{ transition: 'all 120ms ease' }}
        title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)' }}
        onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
      >
        {sidebarCollapsed
          ? <PanelLeftOpen className="w-5 h-5" />
          : <PanelLeftClose className="w-5 h-5" />
        }
      </button>

      {/* Mode toggle with Framer Motion sliding pill */}
      <div className="flex rounded-full bg-[rgba(242,240,235,0.05)] p-1 relative">
        {MODES.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onModeChange(key)}
            className="relative px-5 py-1.5 text-sm font-[family-name:var(--font-jetbrains)] rounded-full"
            style={{
              color: mode === key ? '#09090a' : 'rgba(242,240,235,0.5)',
              transition: 'color 120ms ease',
              zIndex: 1,
            }}
            onMouseEnter={(e) => {
              if (mode !== key) e.currentTarget.style.color = '#F2F0EB'
            }}
            onMouseLeave={(e) => {
              if (mode !== key) e.currentTarget.style.color = 'rgba(242,240,235,0.5)'
            }}
          >
            <AnimatePresence>
              {mode === key && (
                <motion.span
                  layoutId="mode-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(to right, #F5A623, #D4900F)',
                    zIndex: -1,
                    boxShadow: '0 4px 20px rgba(245,166,35,0.25)',
                  }}
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.35 }}
                />
              )}
            </AnimatePresence>
            {label}
          </button>
        ))}
      </div>

      {/* Quota */}
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
        <p className="text-[11px] font-[family-name:var(--font-jetbrains)] text-[rgba(242,240,235,0.5)]">
          {requestsRemaining} req.
        </p>
      </div>
    </header>
  )
}
