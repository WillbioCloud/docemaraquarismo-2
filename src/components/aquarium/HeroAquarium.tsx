import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Mouse, MoveRight, Pause, Play } from 'lucide-react'
import { aquariumVideo, posterRoot } from '../../data/aquarium'
import { Hardscape } from './Hardscape'
import { useAquarium } from './useAquarium'
import './aquarium.css'

function AquariumLoop({ playing, onFailure }: { playing: boolean; onFailure: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (!playing) {
      video.pause()
      return
    }

    let cancelled = false
    video.muted = true
    video.play().catch(error => {
      if (!cancelled && error.name !== 'AbortError') onFailure()
    })
    const timeout = ready ? undefined : window.setTimeout(onFailure, 15000)
    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [playing, ready, onFailure])

  return (
    <video ref={ref} className={ready ? 'is-ready' : undefined}
      src={aquariumVideo} autoPlay={playing} muted playsInline loop
      tabIndex={-1} disablePictureInPicture onError={onFailure}
      onPlaying={event => {
        if (!playing) event.currentTarget.pause()
        else setReady(true)
      }}
    />
  )
}

const posters = (type: string) => [720, 1024, 1376]
  .map(width => `${posterRoot}/aquarium-poster-${width}.${type} ${width}w`).join(', ')
// A landscape poster covering a portrait hero is much wider than the viewport.
const posterSizes = '(orientation: portrait) 178svh, 100vw'

function AquariumBackground({ playing, enabled, onFailure, onPoster }: {
  playing: boolean
  enabled: boolean
  onFailure: () => void
  onPoster: (url: string) => void
}) {
  // Once started, keep the same video and timestamp through pauses.
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (!enabled) setStarted(false)
    else if (playing && !started) {
      const frame = requestAnimationFrame(() => setStarted(true))
      return () => cancelAnimationFrame(frame)
    }
  }, [enabled, playing, started])

  return (
    <div className="aquarium-background">
      <picture>
        <source type="image/avif" srcSet={posters('avif')} sizes={posterSizes} />
        <img alt="" fetchPriority="high" width="1376" height="768"
          src={posterRoot + '/aquarium-poster-1376.webp'} srcSet={posters('webp')} sizes={posterSizes}
          onLoad={event => onPoster(event.currentTarget.currentSrc)} onError={() => onPoster('')} />
      </picture>
      {enabled && started && <AquariumLoop playing={playing} onFailure={onFailure} />}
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

export function HeroAquarium({ region }: { region: RefObject<HTMLDivElement | null> }) {
  const { hero, motion, playing, paused, setPaused } = useAquarium(region)
  const windowRef = useRef<HTMLDivElement>(null)
  const [poster, setPoster] = useState<string | null>(null)
  const posterLoaded = poster !== null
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
      if (!cancelled && hero.current && windowRef.current) {
        dispose = mountCinema(hero.current, windowRef.current)
      }
    }).catch(error => console.warn('Aquário em modo simples', error))
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [cinematic, hero])

  return (
    <>
      <div className="aquarium-window" ref={windowRef} aria-hidden="true">
        <div className="aquarium-screen">
          <AquariumBackground playing={playing} enabled={motion && posterLoaded && !blocked}
            onPoster={setPoster} onFailure={blockPlayback} />
        </div>
      </div>
      <div className="aquarium-stage" data-paused={motion && paused && !blocked}>
        <section className="hero" ref={hero} aria-labelledby="aquarium-heading">
          <div className="aquarium" aria-hidden="true">
            <div className="aquarium-light" />
            <div className="hero-shade" />
            {poster && <Hardscape poster={poster} />}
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
    </>
  )
}
