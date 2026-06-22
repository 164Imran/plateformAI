'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import * as api from '@/lib/api'

type Tab = 'login' | 'register'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()

  const [tab, setTab] = useState<Tab>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (tab === 'register') {
        await api.register(email, password)
      }
      await login(email, password)
      router.push('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: '#09090a' }}
    >
      {/* Carte centrale */}
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          margin: '0 16px',
          background: '#0f0f10',
          border: '1px solid rgba(242,240,235,0.07)',
          borderRadius: 16,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Ligne de brillance supérieure */}
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(245,166,35,0.3), transparent)',
          }}
        />

        {/* Logo */}
        <div className="flex justify-center pt-8 pb-6">
          <span
            className="font-[family-name:var(--font-syne)] text-2xl font-bold"
            style={{ color: '#F2F0EB' }}
          >
            IM<span style={{ color: '#F5A623' }}>.</span>AI
          </span>
        </div>

        {/* Onglets */}
        <div
          className="flex mx-6 mb-6"
          style={{
            background: 'rgba(242,240,235,0.04)',
            borderRadius: 10,
            padding: 3,
          }}
        >
          {(['login', 'register'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(null) }}
              className="flex-1 py-2 text-sm font-medium transition-all"
              style={{
                borderRadius: 8,
                background: tab === t ? '#1a1a1c' : 'transparent',
                color: tab === t ? '#F2F0EB' : 'rgba(242,240,235,0.4)',
                border: tab === t ? '1px solid rgba(242,240,235,0.08)' : '1px solid transparent',
                fontFamily: 'var(--font-jetbrains, monospace)',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {t === 'login' ? 'Connexion' : 'Inscription'}
            </button>
          ))}
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="px-6 pb-8 flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              style={{
                fontSize: 11,
                letterSpacing: '0.08em',
                color: 'rgba(242,240,235,0.45)',
                fontFamily: 'var(--font-jetbrains, monospace)',
                textTransform: 'uppercase',
              }}
            >
              Email universitaire
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="prenom.nom@cy-tech.fr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                height: 40,
                background: 'rgba(242,240,235,0.04)',
                border: '1px solid rgba(242,240,235,0.1)',
                borderRadius: 10,
                padding: '0 12px',
                color: '#F2F0EB',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 150ms ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(245,166,35,0.5)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(242,240,235,0.1)' }}
            />
          </div>

          {/* Mot de passe */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              style={{
                fontSize: 11,
                letterSpacing: '0.08em',
                color: 'rgba(242,240,235,0.45)',
                fontFamily: 'var(--font-jetbrains, monospace)',
                textTransform: 'uppercase',
              }}
            >
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              placeholder={tab === 'register' ? '8 caractères minimum' : '••••••••'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                height: 40,
                background: 'rgba(242,240,235,0.04)',
                border: '1px solid rgba(242,240,235,0.1)',
                borderRadius: 10,
                padding: '0 12px',
                color: '#F2F0EB',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 150ms ease',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(245,166,35,0.5)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(242,240,235,0.1)' }}
            />
          </div>

          {/* Message d'erreur */}
          {error && (
            <p
              style={{
                fontSize: 13,
                color: '#ef4444',
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: 8,
                padding: '8px 12px',
              }}
            >
              {error}
            </p>
          )}

          {/* Bouton submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              height: 42,
              background: loading ? 'rgba(245,166,35,0.5)' : '#F5A623',
              color: '#09090a',
              border: 'none',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 150ms ease, opacity 150ms ease',
              marginTop: 4,
            }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = '#d4900f' }}
            onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = '#F5A623' }}
          >
            {loading
              ? 'Chargement…'
              : tab === 'login'
                ? 'Se connecter'
                : 'Créer mon compte'}
          </button>

          {/* Mention domaine autorisé */}
          <p
            style={{
              fontSize: 11,
              color: 'rgba(242,240,235,0.25)',
              textAlign: 'center',
              fontFamily: 'var(--font-jetbrains, monospace)',
            }}
          >
            Réservé aux adresses @cy-tech.fr et @cyu.fr
          </p>
        </form>
      </div>
    </div>
  )
}
