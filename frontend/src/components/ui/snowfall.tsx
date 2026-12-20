import { useEffect, useRef } from 'react'
import { useSnow } from '@/lib/snow'

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; alpha: number }

const MAX_FLAKES = 90

const createFlake = (width: number, height: number, randomY: boolean): Flake => ({
  x: Math.random() * width,
  y: randomY ? Math.random() * height : -10,
  r: 0.8 + Math.random() * 2.2,
  speed: 25 + Math.random() * 45,
  drift: 8 + Math.random() * 18,
  phase: Math.random() * Math.PI * 2,
  alpha: 0.35 + Math.random() * 0.55,
})

export function Snowfall() {
  const enabled = useSnow((s) => s.enabled)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!enabled || !canvas) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduceMotion.matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let frame = 0
    let last = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(MAX_FLAKES, Math.max(25, Math.floor((width * height) / 14000)))
      flakes = Array.from({ length: count }, () => createFlake(width, height, true))
    }

    const draw = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.1) : 0
      last = time
      const dark = document.documentElement.classList.contains('dark')
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = dark ? '#ffffff' : '#6b8fc4'
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.y += f.speed * dt
        f.phase += dt * 0.9
        f.x += Math.sin(f.phase) * f.drift * dt
        if (f.y - f.r > height) flakes[i] = createFlake(width, height, false)
        else if (f.x < -10) f.x = width + 10
        else if (f.x > width + 10) f.x = -10
        ctx.globalAlpha = f.alpha
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }

    const start = () => {
      if (frame) return
      last = 0
      frame = requestAnimationFrame(draw)
    }
    const stop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop()
        ctx.clearRect(0, 0, width, height)
      } else start()
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    reduceMotion.addEventListener('change', onMotionChange)
    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      reduceMotion.removeEventListener('change', onMotionChange)
    }
  }, [enabled])

  if (!enabled) return null
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] h-full w-full" />
}
