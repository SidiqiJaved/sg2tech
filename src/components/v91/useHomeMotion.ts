import { useEffect, useRef } from 'react'

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value))
}

function sectionProgress(section: HTMLElement, viewportHeight: number) {
  const { top, height } = section.getBoundingClientRect()
  const travel = height - viewportHeight
  return clampProgress(
    travel > 30 ? -top / travel : (viewportHeight * 0.75 - top) / (height + viewportHeight * 0.35),
  )
}

export function useHomeMotion() {
  const heroRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const thinkingRef = useRef<HTMLElement>(null)
  const technologyRef = useRef<HTMLElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    const frame = frameRef.current
    const svg = svgRef.current
    const thinking = thinkingRef.current
    const technology = technologyRef.current
    const count = countRef.current
    if (!hero || !frame || !svg || !thinking || !technology || !count) return

    const stages = [...technology.querySelectorAll<HTMLElement>('[data-tech-stage]')]
    const firstStage = stages[0]
    const lastStage = stages.at(-1)
    if (!firstStage || !lastStage) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stackedRail = window.matchMedia('(max-width: 767px)')
    let raf = 0
    let visualProgress = 0
    let thoughtStep = -1
    let techStep = -1
    let techTravel = 1
    let heroVisible = true

    const updateVisualPlayback = () => {
      if (reducedMotion.matches || !heroVisible) svg.pauseAnimations()
      else svg.unpauseAnimations()
    }

    const render = () => {
      raf = 0
      if (reducedMotion.matches) return

      const viewportHeight = window.innerHeight
      const heroBox = hero.getBoundingClientRect()
      const thoughtProgress = sectionProgress(thinking, viewportHeight)
      const techProgress = stackedRail.matches
        ? clampProgress(
            (viewportHeight * 0.66 - firstStage.getBoundingClientRect().top) / techTravel,
          )
        : sectionProgress(technology, viewportHeight)

      const targetProgress = clampProgress(-heroBox.top / heroBox.height)
      visualProgress += (targetProgress - visualProgress) * 0.12
      frame.style.setProperty('--hero-visual-shift', `${visualProgress * 64}px`)
      frame.style.setProperty('--hero-visual-opacity', String(1 - visualProgress * 0.6))
      thinking.style.setProperty('--thought-progress', String(thoughtProgress))
      technology.style.setProperty('--tech-progress', String(techProgress))

      const nextThought = Math.min(2, Math.floor(thoughtProgress * 3))
      if (nextThought !== thoughtStep) {
        thinking.dataset.currentStep = String(nextThought)
        count.textContent = `0${nextThought + 1} / 03`
        thoughtStep = nextThought
      }

      const nextTech = Math.min(stages.length - 1, Math.floor(techProgress * stages.length))
      if (nextTech !== techStep) {
        stages.forEach((stage, index) => {
          stage.classList.toggle('v91-tech-reached', index <= nextTech)
          stage.classList.toggle('v91-tech-current', index === nextTech)
        })
        techStep = nextTech
      }

      if (Math.abs(targetProgress - visualProgress) > 0.001) schedule()
    }

    const schedule = () => {
      if (!raf && !reducedMotion.matches) raf = requestAnimationFrame(render)
    }

    const resize = () => {
      if (stackedRail.matches) {
        techTravel = Math.max(
          1,
          lastStage.getBoundingClientRect().top - firstStage.getBoundingClientRect().top,
        )
        technology.style.setProperty('--tech-travel', `${techTravel}px`)
      }
      schedule()
    }

    const updateMotion = () => {
      if (reducedMotion.matches) {
        delete thinking.dataset.motion
        delete technology.dataset.motion
        for (const stage of stages) stage.classList.remove('v91-tech-reached', 'v91-tech-current')
        techStep = -1
      } else {
        thinking.dataset.motion = 'true'
        technology.dataset.motion = 'true'
      }
      updateVisualPlayback()
      resize()
    }

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry?.isIntersecting ?? true
      updateVisualPlayback()
    })
    observer.observe(hero)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(technology)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    reducedMotion.addEventListener('change', updateMotion)
    updateMotion()

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      reducedMotion.removeEventListener('change', updateMotion)
    }
  }, [])

  return { heroRef, frameRef, svgRef, thinkingRef, technologyRef, countRef }
}
