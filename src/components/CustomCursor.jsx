import { useEffect, useRef, useState } from 'react'

// Two-layer cursor — a small dot and a trailing ring. Desktop-only.
export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    setEnabled(true)

    let x = 0, y = 0, rx = 0, ry = 0
    const move = (e) => { x = e.clientX; y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`
    }
    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rx - 16}px, ${ry - 16}px)`
      requestAnimationFrame(loop)
    }
    const enter = () => ring.current?.classList.add('scale-150','bg-gold/20')
    const leave = () => ring.current?.classList.remove('scale-150','bg-gold/20')

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a,button,input,textarea,select,[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave)
    })
    loop()
    return () => window.removeEventListener('mousemove', move)
  }, [])

  if (!enabled) return null
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-gold mix-blend-difference" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-gold/60 transition-[transform,background-color] duration-200" />
    </>
  )
}
