import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/cn'
import { setMotionPaused, useMotionPaused } from './motion'

export function MotionToggle({
  className,
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  const paused = useMotionPaused()
  const Icon = paused ? Play : Pause
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold motion-reduce:hidden',
        light ? 'text-ink-mute hover:text-ink' : 'text-[#c9cbd0] hover:text-white',
        className,
      )}
    >
      <Icon aria-hidden size={14} />
      {paused ? 'Play animation' : 'Pause animation'}
    </button>
  )
}
