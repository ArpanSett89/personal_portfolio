import { useEffect, useRef } from 'react'

type CursorVariant = 'default' | 'interactive' | 'text'

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  '[role="tab"]',
  '[role="switch"]',
  '.stepper-card',
  '.project-card-trigger',
].join(', ')

const TEXT_SELECTOR = 'input, textarea, [contenteditable="true"]'

function resolveTarget(target: EventTarget | null): {
  variant: CursorVariant
  label: string
} {
  if (!(target instanceof Element)) {
    return { variant: 'default', label: '' }
  }

  if (target.closest(TEXT_SELECTOR)) {
    return { variant: 'text', label: '' }
  }

  const labelledEl = target.closest('[data-cursor]')
  const customLabel = labelledEl?.getAttribute('data-cursor')?.trim() ?? ''

  const interactiveEl = target.closest(INTERACTIVE_SELECTOR)
  if (interactiveEl || customLabel) {
    return { variant: 'interactive', label: customLabel }
  }

  return { variant: 'default', label: '' }
}

/**
 * Mobile-developer designer cursor: shows a circular touch reticle by default,
 * morphs into a mini phone wireframe on interactive hover, and emits a tap
 * ripple on click.
 */
export function DesignerCursor() {
  const layerRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let rafId = 0
    let enabled = false
    let visible = false
    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let currentVariant: CursorVariant = 'default'
    let currentLabel = ''

    const applyVariant = (variant: CursorVariant, label: string) => {
      const dot = dotRef.current
      const ring = ringRef.current
      const labelEl = labelRef.current
      if (!dot || !ring || !labelEl) return

      if (variant !== currentVariant) {
        dot.classList.remove('is-interactive', 'is-text')
        ring.classList.remove('is-interactive', 'is-text')

        if (variant === 'interactive') {
          dot.classList.add('is-interactive')
          ring.classList.add('is-interactive')
        } else if (variant === 'text') {
          dot.classList.add('is-text')
          ring.classList.add('is-text')
        }
        currentVariant = variant
      }

      if (label !== currentLabel) {
        labelEl.textContent = label
        ring.classList.toggle('has-label', label.length > 0)
        currentLabel = label
      }
    }

    const setVisibility = (nextVisible: boolean) => {
      if (visible === nextVisible) return
      visible = nextVisible
      dotRef.current?.classList.toggle('is-visible', nextVisible)
      ringRef.current?.classList.toggle('is-visible', nextVisible)
      document.documentElement.classList.toggle('has-custom-cursor', nextVisible && enabled)
    }

    const spawnTapRipple = (x: number, y: number) => {
      const layer = layerRef.current
      if (!layer) return

      const ripple = document.createElement('span')
      ripple.className = 'designer-cursor-ripple'
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`

      let removed = false
      const cleanup = () => {
        if (removed) return
        removed = true
        ripple.remove()
      }

      ripple.addEventListener('animationend', cleanup, { once: true })
      window.setTimeout(cleanup, 600)
      layer.appendChild(ripple)
    }

    const tick = () => {
      if (!enabled) return

      const ease = 0.2
      ringX += (mouseX - ringX) * ease
      ringY += (mouseY - ringY) * ease

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!enabled || (event.pointerType && event.pointerType !== 'mouse')) return

      mouseX = event.clientX
      mouseY = event.clientY

      if (!visible) {
        ringX = mouseX
        ringY = mouseY
        setVisibility(true)
      }

      const { variant, label } = resolveTarget(event.target)
      applyVariant(variant, label)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!enabled || (event.pointerType && event.pointerType !== 'mouse')) return
      dotRef.current?.classList.add('is-pressed')
      ringRef.current?.classList.add('is-pressed')
      spawnTapRipple(event.clientX, event.clientY)
    }

    const handlePointerUp = () => {
      dotRef.current?.classList.remove('is-pressed')
      ringRef.current?.classList.remove('is-pressed')
    }

    const handleMouseLeave = () => {
      setVisibility(false)
      handlePointerUp()
    }

    const syncEnvironment = () => {
      const shouldEnable = pointerQuery.matches && !motionQuery.matches
      if (shouldEnable === enabled) return

      enabled = shouldEnable
      window.cancelAnimationFrame(rafId)

      if (enabled) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setVisibility(false)
        applyVariant('default', '')
      }
    }

    syncEnvironment()

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    window.addEventListener('blur', handleMouseLeave)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    pointerQuery.addEventListener('change', syncEnvironment)
    motionQuery.addEventListener('change', syncEnvironment)

    return () => {
      window.cancelAnimationFrame(rafId)
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('blur', handleMouseLeave)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      pointerQuery.removeEventListener('change', syncEnvironment)
      motionQuery.removeEventListener('change', syncEnvironment)
    }
  }, [])

  return (
    <div ref={layerRef} className="designer-cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="designer-cursor-ring">
        <span className="cursor-phone-notch" />
        <span className="cursor-phone-home" />
        <span ref={labelRef} className="designer-cursor-label" />
      </div>
      <div ref={dotRef} className="designer-cursor-dot" />
    </div>
  )
}
