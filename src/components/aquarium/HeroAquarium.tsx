import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Mouse, MoveRight, Pause, Play } from 'lucide-react'
import { aquariumVideo, posterRoot, school, type Fish } from '../../data/aquarium'
import { hasTransparency, useAquarium } from './useAquarium'
import './aquarium.css'

type Playback = {
  playing: boolean
  next: number
  advance: (index: number) => void
  stopFish: () => void
  blockPlayback: () => void
}

function Loop({ src, fish, index, playback }: {
  src: string
  fish?: Fish
  index: number
  playback: Playback
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const { playing, advance, blockPlayback } = playback

  useEffect(() => {
    const video = ref.current
    if (!video || status === 'failed') return
    if (!playing) {
      video.pause()
      return
    }

    // Keep the same video node and timestamp across pauses and tab changes.
    let cancelled = false
    const fail = () => {
      if (!cancelled) setStatus('failed')
    }
    video.muted = true
    video.play().catch(error => {
      if (cancelled || error.name === 'AbortError') return
      if (error.name === 'NotAllowedError') blockPlayback()
      else fail()
    })
    const timeout = status === 'loading' ? window.setTimeout(fail, 15000) : undefined
    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [playing, status, blockPlayback])

  useEffect(() => {
    if (status !== 'loading') advance(index)
  }, [status, advance, index])

  if (status === 'failed') return null
  return (
    <video ref={ref} className={status === 'ready' ? 'is-ready' : undefined}
      crossOrigin="anonymous" src={src} autoPlay={playing} muted playsInline loop
      tabIndex={-1} disablePictureInPicture
      onLoadedMetadata={event => {
        if (fish?.phase) event.currentTarget.currentTime = fish.phase
      }}
      onError={() => setStatus('failed')}
      onPlaying={event => {
        if (!playing) {
          event.currentTarget.pause()
          return
        }
        if (status !== 'loading') return
        if (fish && !hasTransparency(event.currentTarget)) {
          playback.stopFish()
          setStatus('failed')
        } else {
          setStatus('ready')
        }
      }}
    />
  )
}

const posters = (type: string) => [720, 1024, 1376]
  .map(width => `${posterRoot}/aquarium-poster-${width}.${type} ${width}w`).join(', ')
// A landscape poster covering a portrait hero is much wider than the viewport.
const posterSizes = '(orientation: portrait) 178svh, 100vw'

function AquariumBackground({ playback, onPoster }: {
  playback: Playback
  onPoster: () => void
}) {
  return (
    <div className="aquarium-background">
      <picture>
        <source type="image/avif" srcSet={posters('avif')} sizes={posterSizes} />
        <img alt="" fetchPriority="high" width="1376" height="768"
          src={posterRoot + '/aquarium-poster-1376.webp'} srcSet={posters('webp')} sizes={posterSizes}
          onLoad={onPoster} onError={onPoster} />
      </picture>
      {playback.next >= 0 && <Loop src={aquariumVideo} playback={playback} index={0} />}
    </div>
  )
}

function FishLayer({ fish, index, playback }: { fish: Fish; index: number; playback: Playback }) {
  const { x, y, periodX, periodY, phase } = fish.rest
  // Follow the actual layer size, capped on wide displays.
  const offset = (px: number, ratio: number) =>
    `min(${px * 1.25}px, ${100 * px * ratio / (14.4 * fish.desktop[2])}%)`
  const style = {
    '--rest-x': offset(x, 1),
    '--rest-y': offset(y, fish.dimensions[0] / fish.dimensions[1]),
    '--period-x': periodX + 's', '--period-y': periodY + 's',
    '--rest-delay': -phase + 's',
    '--rest-state': playback.playing ? undefined : 'paused',
    '--x': fish.desktop[0] + '%', '--y': fish.desktop[1] + '%', '--w': fish.desktop[2] + '%',
    '--tx': fish.tablet[0] + '%', '--ty': fish.tablet[1] + '%', '--tw': fish.tablet[2] + '%',
    '--mx': fish.mobile[0] + '%', '--my': fish.mobile[1] + '%', '--mw': fish.mobile[2] + '%',
    zIndex: fish.z, opacity: fish.opacity, filter: fish.light,
    aspectRatio: fish.dimensions.join(' / '),
  } as CSSProperties

  return (
    <div className="fish-position" data-fish={fish.id} data-depth={fish.depth} style={style}>
      <div className="fish-trajectory">
        <div className="fish-rest">
          <div className="fish-facing" data-facing={fish.facing}>
            <img src={fish.fallback} alt="" width={fish.dimensions[0]} height={fish.dimensions[1]}
              fetchPriority="low" onError={e => { e.currentTarget.hidden = true }} />
            {playback.next >= index && (
              <Loop src={fish.video} fish={fish} playback={playback} index={index} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function HeroContent() {
  return <>
    <div className="hero-content container">
      <div className="hero-kicker"><span /> AQUARISMO DE VERDADE <i /></div>
      <h1 id="aquarium-heading">Aquário vivo<br />em <em>equilíbrio</em>.</h1>
      <p>Tudo para criar, cuidar e transformar<br className="desktop" /> o seu aquário em um ecossistema único.</p>
      <div className="hero-buttons">
        <Link to="/produtos" className="button primary">Explorar produtos <ArrowRight size={18} /></Link>
        <Link to="/sobre" className="hero-secondary">Conheça a Doce Mar <ArrowUpRight size={16} /></Link>
      </div>
    </div>
    <div className="hero-side" aria-hidden="true">UM UNIVERSO VIVO DENTRO DE CASA <span>01 / 04</span></div>
    <a href="#explorar" className="scroll-cue"><Mouse size={24} /><span>DESLIZE PARA EXPLORAR</span><ChevronDown size={19} /></a>
    <div className="hero-bottom"><span>EST. PARA QUEM AMA AQUARISMO</span><span>MERGULHE NESSA EXPERIÊNCIA <MoveRight size={15} /></span></div>
  </>
}

export function HeroAquarium() {
  const { hero, motion, playing, paused, setPaused } = useAquarium()
  const [posterLoaded, setPosterLoaded] = useState(false)
  const [next, setNext] = useState(-1)
  const [unsupported, setUnsupported] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const blockPlayback = useCallback(() => setBlocked(true), [])

  // The router resets the viewport on page changes, including history traversal.
  useEffect(() => {
    if (!posterLoaded || location.hash !== '#explorar') return
    const frame = requestAnimationFrame(() => {
      document.getElementById('explorar')?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [posterLoaded])

  const cinematic = motion && posterLoaded && !blocked && !paused
  useEffect(() => {
    if (!cinematic) return
    let cancelled = false
    let dispose: (() => void) | undefined
    import('./cinema').then(({ mountCinema }) => {
      if (!cancelled && hero.current) dispose = mountCinema(hero.current)
    }).catch(error => console.warn('Aquário em modo simples', error))
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [cinematic, hero])

  useEffect(() => {
    if (!motion) setNext(-1)
    else if (posterLoaded && playing && next < 0) {
      const frame = requestAnimationFrame(() => setNext(0))
      return () => cancelAnimationFrame(frame)
    }
  }, [motion, playing, posterLoaded, next])

  const advance = useCallback((index: number) => {
    if (!playing || unsupported || index >= school.length) return
    setNext(current => current === index ? index + 1 : current)
  }, [playing, unsupported])

  const playback = {
    playing, next: blocked ? -1 : next, advance, blockPlayback,
    stopFish: () => setUnsupported(true),
  }

  return (
    <div className="aquarium-stage" data-paused={motion && paused && !blocked}>
    <section className="hero" ref={hero} aria-labelledby="aquarium-heading">
      <div className="aquarium" aria-hidden="true">
        <AquariumBackground playback={playback} onPoster={() => setPosterLoaded(true)} />
        <div className="aquarium-light" />
        <div className="aquarium-fish">
          {posterLoaded && school.map((fish, i) =>
            <FishLayer key={fish.id} fish={fish} index={i + 1} playback={playback} />
          )}
        </div>
        <div className="hero-shade" />
        <div className="aquarium-shore" />
      </div>
      <HeroContent />
      {motion && !blocked && (
        <button type="button" className="aquarium-pause" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Reproduzir aquário' : 'Pausar aquário'}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </section>
    </div>
  )
}
