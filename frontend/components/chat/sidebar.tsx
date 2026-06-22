'use client'

import { X, LogOut, MessageSquare } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Conversation } from '@/lib/types'

type SidebarProps = {
  conversations: Conversation[]
  activeConversationId: number | null
  onSelectConversation: (id: number) => void
  onNewConversation: () => void
  mobileOpen: boolean
  onMobileClose: () => void
  isCollapsed: boolean
  onToggleCollapse: () => void
}

const SIDEBAR_OPEN = 280
const SIDEBAR_CLOSED = 72

function groupConversations(conversations: Conversation[]) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
  const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

  const groups: { label: string; items: Conversation[] }[] = [
    { label: "AUJOURD'HUI", items: [] },
    { label: 'HIER', items: [] },
    { label: '7 DERNIERS JOURS', items: [] },
    { label: 'PLUS ANCIEN', items: [] },
  ]

  for (const conv of conversations) {
    const d = new Date(conv.createdAt)
    if (d >= today) groups[0].items.push(conv)
    else if (d >= yesterday) groups[1].items.push(conv)
    else if (d >= lastWeek) groups[2].items.push(conv)
    else groups[3].items.push(conv)
  }

  return groups.filter((g) => g.items.length > 0)
}

// Éasing exponentiel — décélère vite, très naturel
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const DUR = '320ms'

export function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  mobileOpen,
  onMobileClose,
  isCollapsed,
}: SidebarProps) {
  const { user, logout } = useAuth()
  const router = useRouter()
  const groups = groupConversations(conversations)

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const userInitials = user?.email
    ? user.email.slice(0, 2).toUpperCase()
    : 'IE'

  // Le contenu disparaît vite (120ms), puis la largeur suit (320ms)
  // À l'ouverture, la largeur précède, puis le contenu apparaît
  const contentVisible = !isCollapsed

  return (
    <>
      {/* Backdrop mobile */}
      <div
        onClick={onMobileClose}
        className="lg:hidden"
        style={{
          position: 'fixed', inset: 0, zIndex: 40,
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          transition: `opacity 260ms ease`,
        }}
      />

      {/* ── Desktop sidebar ────────────────────────────────── */}
      <aside
        className="hidden lg:flex flex-col glass-effect border-r border-[rgba(242,240,235,0.07)] rounded-r-2xl h-full"
        style={{
          width: isCollapsed ? SIDEBAR_CLOSED : SIDEBAR_OPEN,
          flexShrink: 0,
          overflow: 'hidden',
          position: 'relative',
          zIndex: 10,
          // GPU-friendly : will-change évite le reflow à chaque frame
          willChange: 'width',
          transition: `width ${DUR} ${EASE}`,
        }}
      >
        {/*
          Contenu interne fixé à SIDEBAR_OPEN px.
          L'aside clippe sans reflow — c'est ce qui rend la transition fluide.
        */}
        <div
          className="flex flex-col h-full"
          style={{ width: SIDEBAR_OPEN, minWidth: SIDEBAR_OPEN }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 h-14 border-b border-[rgba(242,240,235,0.07)]">
            <h1
              className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#F2F0EB] animate-glow-breathe"
              style={{
                opacity: contentVisible ? 1 : 0,
                transition: `opacity ${contentVisible ? '200ms' : '100ms'} ease`,
                transitionDelay: contentVisible ? '160ms' : '0ms',
                whiteSpace: 'nowrap',
              }}
            >
              IM<span className="text-[#F5A623]">.</span>AI
            </h1>
          </div>

          {/* Bouton nouvelle conversation */}
          <div style={{ padding: 12, position: 'relative', height: 64 }}>

            {/* État rétracté — cercle centré dans les 72px */}
            <button
              onClick={onNewConversation}
              title="Nouvelle conversation"
              style={{
                position: 'absolute',
                left: 0, top: 12,
                width: SIDEBAR_CLOSED,        // 72px — pleine largeur visible
                height: 40,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: contentVisible ? 0 : 1,
                pointerEvents: contentVisible ? 'none' : 'auto',
                transition: `opacity ${contentVisible ? '80ms' : '200ms'} ease`,
                transitionDelay: contentVisible ? '0ms' : '180ms',
                color: 'rgba(242,240,235,0.45)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#F5A623' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(242,240,235,0.45)' }}
            >
              <span style={{
                width: 32, height: 32, borderRadius: '50%',
                border: '1.5px dashed currentColor',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, lineHeight: 1,
                transition: 'border-color 150ms ease, color 150ms ease, background 150ms ease',
              }}>
                +
              </span>
            </button>

            {/* État ouvert — bouton pleine largeur */}
            <button
              onClick={onNewConversation}
              style={{
                position: 'absolute',
                left: 12, top: 12,
                width: SIDEBAR_OPEN - 24,     // 256px avec padding
                height: 40,
                display: 'flex', alignItems: 'center', gap: 8,
                paddingLeft: 12, paddingRight: 12,
                border: '1px dashed rgba(242,240,235,0.15)',
                borderRadius: 12,
                color: 'rgba(242,240,235,0.5)',
                opacity: contentVisible ? 1 : 0,
                pointerEvents: contentVisible ? 'auto' : 'none',
                transition: `opacity ${contentVisible ? '200ms' : '80ms'} ease, background 150ms ease, border-color 150ms ease, color 150ms ease`,
                transitionDelay: contentVisible ? '160ms' : '0ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(245,166,35,0.06)'
                e.currentTarget.style.borderColor = 'rgba(245,166,35,0.4)'
                e.currentTarget.style.color = '#F5A623'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = ''
                e.currentTarget.style.borderColor = 'rgba(242,240,235,0.15)'
                e.currentTarget.style.color = 'rgba(242,240,235,0.5)'
              }}
            >
              <span style={{
                width: 18, height: 18, borderRadius: '50%',
                border: '1.5px solid currentColor',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, fontSize: 14, lineHeight: 1,
              }}>+</span>
              <span className="text-sm font-[family-name:var(--font-jetbrains)]" style={{ whiteSpace: 'nowrap' }}>
                Nouvelle conversation
              </span>
            </button>

          </div>

          {/* Liste des conversations */}
          <div
            className="flex-1 overflow-y-auto custom-scrollbar px-2"
            style={{
              opacity: contentVisible ? 1 : 0,
              pointerEvents: contentVisible ? 'auto' : 'none',
              transition: `opacity ${contentVisible ? '200ms' : '100ms'} ease`,
              transitionDelay: contentVisible ? '140ms' : '0ms',
            }}
          >
            {groups.map((group) => (
              <div key={group.label} className="mb-4">
                <h3
                  className="px-2 py-2 font-[family-name:var(--font-jetbrains)] font-medium"
                  style={{ fontSize: 10, letterSpacing: '0.12em', color: '#3a3a3a', whiteSpace: 'nowrap' }}
                >
                  {group.label}
                </h3>
                {group.items.map((conv) => {
                  const active = activeConversationId === conv.id
                  return (
                    <button
                      key={conv.id}
                      onClick={() => onSelectConversation(conv.id)}
                      className="w-full text-left px-3 py-2.5 mb-0.5 text-sm text-[#F2F0EB] flex items-center gap-2"
                      style={{
                        background: active ? 'rgba(245,166,35,0.08)' : '',
                        borderLeft: active ? '2px solid #F5A623' : '2px solid transparent',
                        borderRadius: '0 10px 10px 0',
                        overflow: 'hidden', whiteSpace: 'nowrap',
                        transition: 'background 100ms ease',
                      }}
                      onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
                      onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = '' }}
                      onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)' }}
                      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                    >
                      <MessageSquare className="w-4 h-4 flex-shrink-0 text-[rgba(242,240,235,0.35)]" />
                      <span className="overflow-hidden text-ellipsis">{conv.title}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Footer utilisateur */}
          <div className="p-3 border-t border-[rgba(242,240,235,0.07)]">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-[#F5A623] to-[#D4900F] text-[#09090a] text-xs font-bold font-[family-name:var(--font-jetbrains)] rounded-xl"
                style={{ flexShrink: 0 }}
              >
                {userInitials}
              </div>
              <div
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transition: `opacity ${contentVisible ? '200ms' : '80ms'} ease`,
                  transitionDelay: contentVisible ? '160ms' : '0ms',
                  overflow: 'hidden', whiteSpace: 'nowrap', flex: 1,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="text-sm text-[#F2F0EB] truncate">{user?.email ?? '—'}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-[rgba(242,240,235,0.35)] hover:text-[#ef4444] rounded-lg hover:bg-[rgba(242,240,235,0.05)]"
                  style={{ transition: 'all 120ms ease', flexShrink: 0 }}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Mobile sidebar (overlay) ──────────────────────── */}
      <div
        className="lg:hidden"
        style={{
          position: 'fixed', inset: 0, zIndex: 50, width: SIDEBAR_OPEN,
          transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: `transform ${DUR} ${EASE}`,
          pointerEvents: mobileOpen ? 'auto' : 'none',
        }}
      >
        <div className="flex flex-col h-full glass-effect border-r border-[rgba(242,240,235,0.07)] rounded-r-2xl">
          <div className="flex items-center justify-between px-4 h-14 border-b border-[rgba(242,240,235,0.07)]">
            <h1 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#F2F0EB] animate-glow-breathe">
              IM<span className="text-[#F5A623]">.</span>AI
            </h1>
            <button onClick={onMobileClose} className="p-2 text-[rgba(242,240,235,0.35)] hover:text-[#F2F0EB] rounded-lg hover:bg-[rgba(242,240,235,0.05)]" style={{ transition: 'all 120ms ease' }}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-3">
            <button
              onClick={onNewConversation}
              className="w-full h-10 flex items-center gap-2 px-3 border border-dashed border-[rgba(242,240,235,0.15)] text-[rgba(242,240,235,0.5)] text-sm font-[family-name:var(--font-jetbrains)]"
              style={{ borderRadius: 12, transition: 'background 150ms ease, border-color 150ms ease, color 150ms ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(245,166,35,0.06)'; e.currentTarget.style.borderColor = 'rgba(245,166,35,0.4)'; e.currentTarget.style.color = '#F5A623' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = ''; e.currentTarget.style.borderColor = 'rgba(242,240,235,0.15)'; e.currentTarget.style.color = 'rgba(242,240,235,0.5)' }}
            >
              <span style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid currentColor', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 14, lineHeight: 1 }}>+</span>
              <span>Nouvelle conversation</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar px-2">
            {groups.map((group) => (
              <div key={group.label} className="mb-4">
                <h3 className="px-2 py-2 font-[family-name:var(--font-jetbrains)] font-medium" style={{ fontSize: 10, letterSpacing: '0.12em', color: '#3a3a3a' }}>
                  {group.label}
                </h3>
                {group.items.map((conv) => {
                  const active = activeConversationId === conv.id
                  return (
                    <button key={conv.id} onClick={() => onSelectConversation(conv.id)}
                      className="w-full text-left px-3 py-2.5 mb-0.5 text-sm text-[#F2F0EB] flex items-center gap-2 truncate"
                      style={{ background: active ? 'rgba(245,166,35,0.08)' : '', borderLeft: active ? '2px solid #F5A623' : '2px solid transparent', borderRadius: '0 10px 10px 0', transition: 'background 100ms ease' }}
                    >
                      <MessageSquare className="w-4 h-4 flex-shrink-0 text-[rgba(242,240,235,0.35)]" />
                      <span className="truncate">{conv.title}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-[rgba(242,240,235,0.07)]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-[#F5A623] to-[#D4900F] text-[#09090a] text-xs font-bold rounded-xl">{userInitials}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#F2F0EB] truncate">{user?.email ?? '—'}</p>
              </div>
              <button onClick={handleLogout} className="p-2 text-[rgba(242,240,235,0.35)] hover:text-[#ef4444] rounded-lg" style={{ transition: 'all 120ms ease' }}>
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
