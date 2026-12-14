// Vite validates the complete set before allowing CDN delivery.
declare const __HERO_VIDEOS__: Record<string, string> | null
const root = '/media/hero'
export const aquariumVideo = __HERO_VIDEOS__?.tank ?? root + '/background/tank-light.webm'
export const posterRoot = root + '/posters'

type Placement = [xPercent: number, yPercent: number, widthPercent: number]

export type Fish = {
  id: string
  video: string
  fallback: string
  dimensions: [number, number]
  desktop: Placement
  tablet: Placement
  mobile: Placement
  depth: 'near' | 'middle' | 'far'
  z: number
  facing: 'left' | 'right'
  opacity: number
  light: string
  phase: number
  // Peak offsets in CSS pixels at 1440px, periods and initial elapsed time in seconds.
  rest: { x: number; y: number; periodX: number; periodY: number; phase: number }
  // Fraction of scroll, vertical travel in hero heights and final uniform scale.
  motion: { start: number; end: number; rise: number; tabletRise: number; scale: number }
}

function fish(id: string, settings: Omit<Fish, 'id' | 'video' | 'fallback'>): Fish {
  return {
    id,
    video: __HERO_VIDEOS__?.[id] ?? `${root}/fish/mini-${id}.webm`,
    fallback: `${root}/fallbacks/mini-${id}.webp`,
    ...settings,
  }
}

// Array order sets loading priority. Coordinates refer to the center of each fish.
export const school = [
  fish('discus-primary', {
    dimensions: [420, 348], desktop: [61, 69, 18.5], tablet: [73, 69, 27], mobile: [52, 28, 33],
    depth: 'near', z: 4, facing: 'right', opacity: 0.98, phase: 0,
    light: 'brightness(.95) saturate(.94)',
    rest: { x: 1.2, y: 3, periodX: 13.7, periodY: 9.6, phase: 2.1 },
    motion: { start: .12, end: .61, rise: .19, tabletRise: .12, scale: 1.065 },
  }),
  fish('angelfish-primary', {
    dimensions: [372, 348], desktop: [74, 22, 10.5], tablet: [83, 22, 16], mobile: [26, 20, 19],
    depth: 'middle', z: 3, facing: 'left', opacity: 0.94, phase: 2.25,
    light: 'brightness(.91) saturate(.88) contrast(.96)',
    rest: { x: 2, y: 4, periodX: 11.9, periodY: 8.7, phase: 5.4 },
    motion: { start: .16, end: .71, rise: -.13, tabletRise: -.1, scale: .97 },
  }),
  fish('discus-secondary', {
    dimensions: [330, 290], desktop: [83, 71, 10], tablet: [86, 84, 14], mobile: [84, 76, 21],
    depth: 'middle', z: 2, facing: 'left', opacity: 0.94, phase: 4.6,
    light: 'brightness(.96) saturate(.9) contrast(.94)',
    rest: { x: 1, y: 2.2, periodX: 15.3, periodY: 11.3, phase: 8.2 },
    motion: { start: .21, end: .75, rise: -.135, tabletRise: -.045, scale: .95 },
  }),
  fish('angelfish-secondary', {
    dimensions: [264, 232], desktop: [50, 23, 6.7], tablet: [48, 19, 10], mobile: [57, 15, 13],
    depth: 'far', z: 1, facing: 'right', opacity: 0.89, phase: 6.5,
    light: 'brightness(.97) saturate(.84) contrast(.9) blur(.4px)',
    rest: { x: 0.6, y: 1.6, periodX: 12.8, periodY: 10.1, phase: 3.7 },
    motion: { start: .1, end: .69, rise: .087, tabletRise: .055, scale: .88 },
  }),
]
