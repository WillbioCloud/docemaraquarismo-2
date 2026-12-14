import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function mountCinema(hero: HTMLElement, viewport: HTMLElement) {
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
    const bank = hero.querySelector('.aquarium-foreground')
    // Move the near bank across first, then let it drop away as the camera advances.
    if (bank) {
      timeline.to(bank, { xPercent: -58, scale: 1.09, duration: .65, ease: 'sine.inOut' }, .04)
        .to(bank, { yPercent: 118, duration: .62, ease: 'power1.in' }, .08)
    }
    timeline.to(viewport.querySelector('.aquarium-background'), {
      scale: tablet ? 1.045 : 1.06, yPercent: -1.4, duration: .95, ease: 'sine.inOut',
    }, 0)

    timeline.to([cue, ...hero.querySelectorAll('.hero-side, .hero-bottom')],
      { autoAlpha: 0, duration: .14, ease: 'sine.inOut' }, .1)
      .to(content, { autoAlpha: 0, duration: .23, ease: 'sine.inOut' }, .15)
      .to(hero.querySelector('.hero-shade'), { opacity: .3, duration: .16, ease: 'sine.inOut' }, .29)
      .to(hero.querySelector('.aquarium-shore'), { opacity: 1, duration: .28, ease: 'sine.inOut' }, .34)
    if (benefits) timeline.from(benefits, { y: 16, opacity: .65, duration: .45, ease: 'power1.out' }, .55)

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
