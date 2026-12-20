import { useEffect, useState } from 'react'
import { useSnow } from '@/lib/snow'

const FLAKES = [
  { l: '5%', t: '14%', s: 16, o: 0.7 },
  { l: '15%', t: '55%', s: 10, o: 0.45 },
  { l: '24%', t: '20%', s: 22, o: 0.75 },
  { l: '33%', t: '66%', s: 12, o: 0.5 },
  { l: '41%', t: '8%', s: 9, o: 0.4 },
  { l: '79%', t: '12%', s: 14, o: 0.6 },
  { l: '88%', t: '30%', s: 24, o: 0.8 },
  { l: '94%', t: '62%', s: 11, o: 0.5 },
  { l: '70%', t: '58%', s: 9, o: 0.4 },
]

const TREES = [
  { l: '-4%', w: 70, h: 120, o: 0.5 },
  { l: '10%', w: 56, h: 96, o: 0.35 },
  { l: '78%', w: 60, h: 104, o: 0.35 },
  { l: '90%', w: 74, h: 128, o: 0.5 },
]

export function SnowBanner() {
  const enabled = useSnow((s) => s.banner)
  const [art, setArt] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || art) return
    let alive = true
    void import('./banner-art').then((m) => {
      if (alive) setArt(m.default)
    })
    return () => {
      alive = false
    }
  }, [enabled, art])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[150px] w-full shrink-0 overflow-hidden select-none md:hidden"
      style={{ background: 'linear-gradient(180deg, #1a3f9a 0%, #112a66 55%, #0a1a43 100%)' }}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 55% 85% at 56% 40%, rgba(120,180,255,0.35), transparent 70%)' }}
      />
      {TREES.map((t, i) => (
        <svg key={i} className="absolute bottom-0" style={{ left: t.l, width: t.w, height: t.h, opacity: t.o, filter: 'blur(1.5px)' }} viewBox="0 0 60 100">
          <path d="M30 0 L52 38 H40 L56 66 H42 L60 100 H0 L18 66 H4 L20 38 H8Z" fill="#071334" />
        </svg>
      ))}
      {FLAKES.map((f, i) => (
        <span key={i} className="absolute text-white" style={{ left: f.l, top: f.t, fontSize: f.s, opacity: f.o, filter: f.s > 18 ? 'blur(0.4px)' : undefined }}>
          ❄
        </span>
      ))}
      {art && <img src={art} alt="" draggable={false} className="absolute top-[-34px] left-[53%] h-auto w-[300px] -translate-x-[47%]" />}
      <svg className="absolute inset-x-0 bottom-[-1px] h-[26px] w-full" viewBox="0 0 390 26" preserveAspectRatio="none">
        <defs>
          <linearGradient id="xk-banner-drift" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf4ff" />
            <stop offset="1" stopColor="#9cc4f2" />
          </linearGradient>
        </defs>
        <path
          d="M0 14 C14 4 22 8 34 12 C46 17 54 6 70 7 C86 8 92 16 108 13 C124 10 130 3 148 5 C166 7 170 15 188 14 C206 13 210 4 228 4 C246 4 250 14 268 15 C286 16 292 6 310 6 C328 6 334 13 350 13 C366 13 376 8 390 6 V26 H0Z"
          fill="url(#xk-banner-drift)"
        />
        <path d="M0 14 C14 4 22 8 34 12 C46 17 54 6 70 7 C86 8 92 16 108 13 C124 10 130 3 148 5 C166 7 170 15 188 14 C206 13 210 4 228 4 C246 4 250 14 268 15 C286 16 292 6 310 6 C328 6 334 13 350 13 C366 13 376 8 390 6" fill="none" stroke="#ffffff" strokeOpacity=".8" strokeWidth="1.2" />
      </svg>
    </div>
  )
}
