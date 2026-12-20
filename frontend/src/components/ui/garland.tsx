import { useEffect, useRef, useState } from 'react'

const COLORS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7']
const SEGMENT_WIDTH = 46

const css = `
@keyframes xk-garland-twinkle { 0%, 100% { opacity: 1; filter: brightness(1.15); } 50% { opacity: .45; filter: brightness(.8); } }
.xk-garland-bulb { animation: xk-garland-twinkle 2.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .xk-garland-bulb { animation: none; } }
`

export function Garland() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [count, setCount] = useState(8)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setCount(Math.max(4, Math.round(el.clientWidth / SEGMENT_WIDTH)))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-3 top-0 z-10 flex h-6 overflow-visible select-none">
      <style>{css}</style>
      {Array.from({ length: count }, (_, i) => {
        const color = COLORS[i % COLORS.length]
        return (
          <div key={i} className="relative h-full flex-1">
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 40 12" preserveAspectRatio="none">
              <path
                d="M0 0.5 Q20 11 40 0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                className="text-muted-foreground/60"
              />
            </svg>
            <span
              className="xk-garland-bulb absolute top-[7px] left-1/2 block h-2.5 w-1.5 -translate-x-1/2 rounded-b-full rounded-t-sm"
              style={{ backgroundColor: color, boxShadow: `0 0 6px 1px ${color}`, animationDelay: `${(i % 5) * 0.45}s` }}
            />
          </div>
        )
      })}
    </div>
  )
}

export function SnowCap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-1.5 left-1/2 h-2 w-[88%] -translate-x-1/2 text-white select-none"
    >
      <path
        d="M0 6 C6 1 12 8 20 4 S34 1 42 5 S56 8 64 3 S80 1 88 5 S97 3 100 6 L100 10 L0 10 Z"
        fill="currentColor"
        opacity="0.95"
      />
    </svg>
  )
}
