import { useEffect, useRef, useState, type RefObject } from 'react'

type Device = Navigator & {
  deviceMemory?: number
  connection?: EventTarget & { saveData?: boolean; effectiveType?: string }
}

export function useAquarium(region: RefObject<HTMLDivElement | null>) {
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
    // Keep decoding across the solid benefits and products between visible areas.
    observer.observe(region.current!)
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
  }, [region])

  return { hero, motion, paused, setPaused, playing: motion && visible && !paused }
}
