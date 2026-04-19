import useScrollReveal from '../hooks/useScrollReveal'

// Wraps children and fades/slides them up when they enter the viewport.
export default function ScrollReveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const { ref, visible } = useScrollReveal()
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
