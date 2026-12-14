import { useEffect, useRef } from 'react'
import { createTimeline, svg } from 'animejs'

interface BorderProps {
  animated?: boolean
}

export function Border({ animated = true }: BorderProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const cssBorder = root.querySelector<HTMLElement>('.border-css')
    const svgBorder = root.querySelector<SVGSVGElement>('.border-svg')
    const lineTop = root.querySelector<SVGLineElement>('.line-top')
    const lineRight = root.querySelector<SVGLineElement>('.line-right')
    const lineBottom = root.querySelector<SVGLineElement>('.line-bottom')
    const lineLeft = root.querySelector<SVGLineElement>('.line-left')

    if (!cssBorder || !svgBorder || !lineTop || !lineRight || !lineBottom || !lineLeft) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!animated || prefersReducedMotion) {
      cssBorder.style.opacity = '1'
      svgBorder.style.opacity = '0'
      return undefined
    }

    cssBorder.style.opacity = '0'
    svgBorder.style.opacity = '1'

    const drawables = [lineTop, lineRight, lineBottom, lineLeft].map((line) =>
      svg.createDrawable(line),
    )

    const timeline = createTimeline({
      defaults: {
        ease: 'linear',
        duration: 200,
      },
    })

    for (const drawable of drawables) {
      timeline.add(drawable, {
        draw: ['0 0', '0 1'],
      })
    }

    timeline
      .add(cssBorder, {
        opacity: [0, 1],
      })
      .add(svgBorder, {
        opacity: [1, 0],
      })

    return () => {
      timeline.revert()
    }
  }, [animated])

  return (
    <div ref={rootRef} className="border-frame" aria-hidden="true">
      <i className="border-css" />
      <svg className="border-svg" height="100%" width="100%">
        <defs>
          <linearGradient id="borderGradient" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9146ff" offset="0%" />
            <stop stopColor="#fe7db7" offset="100%" />
          </linearGradient>
        </defs>
        <line
          className="line-top"
          x1="0"
          y1="0"
          x2="100%"
          y2="0"
          stroke="url(#borderGradient)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          className="line-right"
          x1="100%"
          y1="0"
          x2="100%"
          y2="100%"
          stroke="url(#borderGradient)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          className="line-bottom"
          x1="100%"
          y1="100%"
          x2="0"
          y2="100%"
          stroke="url(#borderGradient)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          className="line-left"
          x1="0"
          y1="100%"
          x2="0"
          y2="0"
          stroke="url(#borderGradient)"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
