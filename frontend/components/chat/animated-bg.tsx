'use client'

import { useEffect, useRef } from 'react'

const BLOBS = [
  { baseX: 0.15, baseY: 0.2, radius: 0.42, freq: 0.000251, phase: 0, amp: 0.11 },
  { baseX: 0.78, baseY: 0.72, radius: 0.36, freq: 0.000209, phase: 2.2, amp: 0.09 },
  { baseX: 0.5, baseY: 0.42, radius: 0.26, freq: 0.000314, phase: 4.1, amp: 0.07 },
]

export function AnimatedBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId: number
    let w = 0, h = 0

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h)

      for (const b of BLOBS) {
        const cx = (b.baseX + Math.sin(t * b.freq + b.phase) * b.amp) * w
        const cy = (b.baseY + Math.cos(t * b.freq * 0.73 + b.phase + 1) * b.amp * 0.9) * h
        const r = b.radius * Math.min(w, h)

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        g.addColorStop(0, 'rgba(245,166,35,0.058)')
        g.addColorStop(0.5, 'rgba(245,166,35,0.02)')
        g.addColorStop(1, 'rgba(245,166,35,0)')

        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  )
}
