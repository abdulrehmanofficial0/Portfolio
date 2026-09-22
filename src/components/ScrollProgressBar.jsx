import { useScrollProgress } from '../hooks/useScrollProgress'

export default function ScrollProgressBar() {
  const progress = useScrollProgress()

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[70] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-teal transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
