import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { site } from './content.js'

export function startMotion(preference) {
  gsap.registerPlugin(ScrollTrigger)
  const lenis = new Lenis({ duration: site.motion.duration, anchors: true })
  const frame = (time) => lenis.raf(time * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(frame)

  const animations = gsap.context(() => {
    gsap.from('.hero h1', {
      clipPath: 'inset(0 0 100% 0)',
      y: 38,
      duration: 0.85,
      ease: 'power4.out',
      clearProps: 'clipPath,transform'
    })
    gsap.from('.restoration-heading h2', {
      yPercent: 24, rotationX: -24, transformPerspective: 650,
      scrollTrigger: { trigger: '.restoration', start: 'top 95%', end: 'top 45%', scrub: true }
    })
    gsap.from('.service-detail', {
      clipPath: 'inset(0 0 0 28%)', scale: .97,
      scrollTrigger: {trigger: '.service-explorer', start: 'top 95%', end: 'top 35%', scrub: true}
    })
    gsap.to('.hero-media', {
      yPercent: 12,
      scale: 1.04,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    })
    gsap.fromTo(
      '.showcase-band img',
      { scale: 1.14, yPercent: -5 },
      {
        scale: 1.01,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: '.showcase-band', start: 'top bottom', end: 'bottom top', scrub: true }
      }
    )
  })

  preference.addEventListener(
    'change',
    () => {
      animations.revert()
      gsap.ticker.remove(frame)
      lenis.destroy()
    },
    { once: true }
  )
}
