import { useCallback, useEffect, useRef } from 'react'
import { animate, createTimeline, stagger, type Timeline } from 'animejs'
import avatarImg from '@/assets/img/avatar.min.jpg'
import { IconChevronDown, IconHand } from '@/components/Icons'
import { LocaleSwitcher } from '@/components/LocaleSwitcher'
import { SocialLinks } from '@/components/SocialLinks'
import { useI18n } from '@/i18n/context'

export function Hero() {
  const { messages } = useI18n()
  const heroRef = useRef<HTMLElement>(null)
  const handRef = useRef<HTMLButtonElement>(null)
  const waveTimelineRef = useRef<Timeline | null>(null)

  const playWave = useCallback((loops: number) => {
    const handIcon = handRef.current?.querySelector<SVGSVGElement>('.icon-hand')
    if (!handIcon) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    waveTimelineRef.current?.revert()

    const wave = createTimeline({
      loop: loops,
      alternate: true,
      defaults: {
        duration: 600,
        ease: 'inOutQuart',
      },
    })
      .add(handIcon, {
        translateY: -10,
        rotate: 45,
      })
      .add(handIcon, {
        translateY: -10,
        rotate: -35,
      })

    waveTimelineRef.current = wave
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const title = hero.querySelector<HTMLElement>('.hero-title')
    const avatar = hero.querySelector<HTMLElement>('.hero-avatar')
    const subtitle = hero.querySelector<HTMLElement>('.hero-subtitle')
    const chevron = hero.querySelector<HTMLElement>('.hero-scroll-btn')
    const socialIcons = hero.querySelectorAll<SVGSVGElement>('.social-icon-img')

    if (!title || !avatar || !subtitle || !chevron) return undefined

    playWave(10)

    const heroTimeline = createTimeline({
      defaults: {
        ease: 'outExpo',
        duration: 750,
      },
    })
      .add(title, {
        scale: [0, 1],
        opacity: [0, 1],
      })
      .add(
        avatar,
        {
          scale: [0, 1],
          rotate: [-25, 0],
          opacity: [0, 1],
        },
        '+=50',
      )
      .add(
        subtitle,
        {
          translateX: [25, 0],
          opacity: [0, 0.72],
        },
        '+=100',
      )
      .add(
        chevron,
        {
          translateY: [-120, 0],
          opacity: [0, 1],
        },
        '+=100',
      )

    const socialAnim = animate(socialIcons, {
      scale: [0, 1],
      opacity: [0, 1],
      delay: stagger(60, { start: 180 }),
      ease: 'outExpo',
      duration: 420,
    })

    return () => {
      waveTimelineRef.current?.revert()
      heroTimeline.revert()
      socialAnim.revert()
    }
  }, [playWave])

  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about')
    if (!aboutEl) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    aboutEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section ref={heroRef} className="hero">
      <LocaleSwitcher className="hero-locale-switcher" />

      <div className="hero-content">
        <img
          className="hero-avatar"
          alt="Jack Mason"
          src={avatarImg}
          width={135}
          height={135}
          decoding="async"
        />

        <div className="hero-title">
          <h1>{messages.intro}</h1>
          <button
            ref={handRef}
            type="button"
            className="hand-button"
            aria-label={messages.hero.waveLabel}
            onClick={() => playWave(4)}
            onMouseEnter={() => playWave(4)}
          >
            <IconHand className="icon-hand" />
          </button>
        </div>

        <h2 className="hero-subtitle">{messages.role}</h2>

        <SocialLinks />
      </div>

      <button
        type="button"
        className="hero-scroll-btn"
        aria-label={messages.hero.scrollToAbout}
        onClick={scrollToAbout}
      >
        <IconChevronDown className="icon-chevron-down" />
      </button>
    </section>
  )
}
