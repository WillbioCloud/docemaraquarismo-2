import { useEffect, useRef, useState } from 'react'

type Device = Navigator & {
  deviceMemory?: number
  connection?: EventTarget & { saveData?: boolean; effectiveType?: string }
}

export function useAquarium() {
  const hero = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [motion, setMotion] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const { connection, deviceMemory, hardwareConcurrency } = navigator as Device
    const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 700px)')
    const limited = (deviceMemory ?? 8) <= 4 || (hardwareConcurrency || 8) <= 4
    const canDecode = document.createElement('video').canPlayType('video/webm; codecs="vp9"')
    function updatePolicy() {
      const slow = ['slow-2g', '2g'].includes(connection?.effectiveType ?? '')
      setMotion(Boolean(canDecode) && !limited && !still.matches && !connection?.saveData && !slow)
    }

    let onScreen = false
    const updateVisibility = () => setVisible(onScreen && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      updateVisibility()
    })
    observer.observe(hero.current!)
    updatePolicy()
    still.addEventListener('change', updatePolicy)
    connection?.addEventListener('change', updatePolicy)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      observer.disconnect()
      still.removeEventListener('change', updatePolicy)
      connection?.removeEventListener('change', updatePolicy)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  return { hero, motion, paused, setPaused, playing: motion && visible && !paused }
}

// Test a decoded frame once. Some decoders support VP9 but ignore its alpha plane.
export function hasTransparency(video: HTMLVideoElement) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 16
  const ctx = canvas.getContext('2d')
  if (!ctx) return false
  try {
    ctx.drawImage(video, 0, 0, 16, 16)
    const pixels = ctx.getImageData(0, 0, 16, 16).data
    return pixels[3] < 16 && pixels[(8 * 16 + 8) * 4 + 3] > 100
  } catch {
    return false
  }
}
