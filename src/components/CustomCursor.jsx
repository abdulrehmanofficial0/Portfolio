import { useEffect, useRef } from 'react'
import { useMousePosition } from '../hooks/useMousePosition'

export default function CustomCursor() {
  const { x, y } = useMousePosition()
  const ringRef = useRef(null)

  useEffect(() => {
    if (ringRef.current) {
      ringRef.current.style.left = `${x}px`
      ringRef.current.style.top = `${y}px`
    }
  }, [x, y])

  return (
    <>
      <div className="cursor-dot" style={{ left: x, top: y }} />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
