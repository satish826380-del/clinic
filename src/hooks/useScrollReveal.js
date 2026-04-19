import { useEffect, useRef, useState } from 'react'

// Intersection Observer hook — toggles `visible` once the element enters viewport.
export default function useScrollReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        obs.unobserve(node)
      }
    }, options)
    obs.observe(node)
    return () => obs.disconnect()
  }, [])

  return { ref, visible }
}
