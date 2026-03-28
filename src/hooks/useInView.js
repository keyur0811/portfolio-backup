import { useEffect, useRef, useState } from 'react'

/**
 * useInView — triggers when an element enters the viewport.
 * Replaces blanket .fade-in which fires immediately even off-screen.
 *
 * Usage:
 *   const [ref, inView] = useInView()
 *   <div ref={ref} className={inView ? 'visible' : 'hidden'}>...</div>
 */
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // animate once then stop watching
        }
      },
      { threshold: 0.12, ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}
