import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { school } from '../../data/aquarium'

gsap.registerPlugin(ScrollTrigger)

export function mountCinema(hero: HTMLElement) {
  const stage = hero.parentElement!
  const content = hero.querySelector<HTMLElement>('.hero-content')!
  const cue = hero.querySelector<HTMLElement>('.scroll-cue')!
  const benefits = stage.nextElementSibling?.querySelector('.benefits-inner')
  const media = gsap.matchMedia()
  media.add({
    active: '(min-width: 701px) and (prefers-reduced-motion: no-preference)',
    tablet: '(max-width: 1050px), (max-aspect-ratio: 6/5)',
  }, context => {
    if (!context.conditions?.active) return
    const tablet = context.conditions.tablet
    const target = location.hash === '#explorar' && document.getElementById('explorar')
    const restoreAnchor = target && Math.abs(target.getBoundingClientRect().top -
      parseFloat(getComputedStyle(target).scrollMarginTop)) < 3
    stage.classList.add('cinematic')
    if (target && restoreAnchor) target.scrollIntoView({ behavior: 'instant' })
    const timeline = gsap.timeline({ paused: true })
    for (const { id, motion, facing } of school) {
      const origin = hero.querySelector<HTMLElement>(`[data-fish="${id}"]`)!
      const path = origin.querySelector<HTMLElement>('.fish-trajectory')!
      const { start, end, rise, tabletRise, scale } = motion
      const duration = end - start
      // offsetLeft is the center before the positioning layer's translate(-50%).
      const distance = () => {
        const margin = origin.offsetWidth * .6 + 8
        return facing === 'right'
          ? hero.clientWidth - origin.offsetLeft + margin
          : -origin.offsetLeft - margin
      }
      timeline.to(path, {
        x: distance, scale: tablet ? 1 + (scale - 1) * .6 : scale,
        ease: 'power1.inOut', duration,
      }, start).to(path, {
        y: () => -hero.clientHeight * (tablet ? tabletRise : rise),
        ease: 'power1.out', duration,
      }, start).to(path, { '--rest-weight': 0, duration: .16, ease: 'sine.inOut' }, start)
        .set(path, { '--drift': 'paused' }, start + .16)
    }

    timeline.to([cue, ...hero.querySelectorAll('.hero-side, .hero-bottom')],
      { autoAlpha: 0, duration: .14, ease: 'sine.inOut' }, .1)
      .to(content, { autoAlpha: 0, duration: .23, ease: 'sine.inOut' }, .15)
      .to(hero.querySelector('.hero-shade'), { opacity: .3, duration: .16, ease: 'sine.inOut' }, .29)
      .to(hero.querySelector('.aquarium-shore'), { opacity: 1, duration: .35 }, .65)
    if (benefits) timeline.from(benefits, { y: 16, opacity: .6, duration: .25, ease: 'power1.out' }, .75)

    function focusPolicy() {
      const progress = timeline.progress()
      if (content.inert !== (progress >= .33)) content.inert = progress >= .33
      if (cue.inert !== (progress >= .21)) cue.inert = progress >= .21
    }
    timeline.eventCallback('onUpdate', focusPolicy)
    ScrollTrigger.create({
      trigger: stage, animation: timeline, start: 'top top',
      end: () => '+=' + (stage.offsetHeight - hero.offsetHeight * .57),
      scrub: .22, invalidateOnRefresh: true,
    })
    return () => {
      content.inert = cue.inert = false
      stage.classList.remove('cinematic')
    }
  }, hero)
  return () => media.revert()
}
