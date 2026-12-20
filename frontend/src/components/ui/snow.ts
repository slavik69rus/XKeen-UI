import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useSnow = create<{
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  garland: boolean
  setGarland: (garland: boolean) => void
  banner: boolean
  setBanner: (banner: boolean) => void
}>()(
  persist(
    (set) => ({
      enabled: false,
      setEnabled: (enabled) => set({ enabled }),
      garland: false,
      setGarland: (garland) => set({ garland }),
      banner: false,
      setBanner: (banner) => set({ banner }),
    }),
    { name: 'xkeen-snow' }
  )
)
